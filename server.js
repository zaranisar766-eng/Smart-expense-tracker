const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "expense.db");
const db = new sqlite3.Database(dbPath);

const SESSION_COOKIE = "expense_session";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve({ id: this.lastID, changes: this.changes });
    });
  });

const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(row);
    });
  });

const parseCookies = (cookieHeader = "") => {
  const cookies = {};
  cookieHeader.split(";").forEach((pair) => {
    const idx = pair.indexOf("=");
    if (idx > -1) {
      const key = pair.slice(0, idx).trim();
      const value = pair.slice(idx + 1).trim();
      cookies[key] = decodeURIComponent(value);
    }
  });
  return cookies;
};

const hashPassword = (password, salt = crypto.randomBytes(16).toString("hex")) => {
  const hashed = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hashed}`;
};

const verifyPassword = (password, storedHash) => {
  if (!storedHash || !storedHash.includes(":")) return false;

  const [salt, originalHash] = storedHash.split(":");
  const candidateHash = crypto.scryptSync(password, salt, 64).toString("hex");

  if (originalHash.length !== candidateHash.length) return false;

  return crypto.timingSafeEqual(
    Buffer.from(originalHash, "hex"),
    Buffer.from(candidateHash, "hex")
  );
};

const setSessionCookie = (res, token) => {
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(
      SESSION_DURATION_MS / 1000
    )}`
  );
};

const clearSessionCookie = (res) => {
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
};

async function ensureColumn(tableName, columnName, columnDef) {
  const columns = await all(`PRAGMA table_info(${tableName})`);
  const exists = columns.some((col) => col.name === columnName);
  if (!exists) {
    await run(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${columnDef}`);
  }
}

async function migrateLegacyPreferencesSchema() {
  const prefColumns = await all(`PRAGMA table_info(preferences)`);
  if (!prefColumns.length) return;

  const hasUserId = prefColumns.some((col) => col.name === "user_id");
  if (hasUserId) return;

  await run(`ALTER TABLE preferences RENAME TO preferences_legacy`);

  await run(`
    CREATE TABLE preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE,
      lang TEXT NOT NULL DEFAULT 'en',
      theme TEXT NOT NULL DEFAULT 'dark',
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  const legacyPref = await get(`SELECT lang, theme FROM preferences_legacy LIMIT 1`);
  const firstUser = await get(`SELECT id FROM users ORDER BY id ASC LIMIT 1`);

  if (legacyPref && firstUser) {
    await run(
      `INSERT INTO preferences (user_id, lang, theme) VALUES (?, ?, ?)`,
      [
        firstUser.id,
        legacyPref.lang || "en",
        legacyPref.theme || "dark",
      ]
    );
  }

  await run(`DROP TABLE preferences_legacy`);
}

const isValidUsername = (username) =>
  typeof username === "string" && /^[a-zA-Z0-9_]{3,30}$/.test(username.trim());

const isValidPassword = (password) =>
  typeof password === "string" && password.length >= 6 && password.length <= 128;

async function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS).toISOString();

  await run(
    `INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)`,
    [token, userId, new Date().toISOString(), expiresAt]
  );

  return token;
}

async function deleteSession(token) {
  await run(`DELETE FROM sessions WHERE token = ?`, [token]);
}

async function authMiddleware(req, res, next) {
  try {
    const cookies = parseCookies(req.headers.cookie || "");
    const token = cookies[SESSION_COOKIE];

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await run(`DELETE FROM sessions WHERE expires_at <= ?`, [
      new Date().toISOString(),
    ]);

    const session = await get(
      `SELECT s.user_id, u.username
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > ?`,
      [token, new Date().toISOString()]
    );

    if (!session) {
      clearSessionCookie(res);
      return res.status(401).json({ message: "Session expired. Please sign in again." });
    }

    req.sessionToken = token;
    req.user = { id: session.user_id, username: session.username };
    next();
  } catch (error) {
    res.status(500).json({ message: "Authentication failed" });
  }
}

async function initDb() {
  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token TEXT NOT NULL UNIQUE,
      user_id INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      t TEXT NOT NULL,
      c TEXT NOT NULL,
      a REAL NOT NULL,
      cur TEXT NOT NULL,
      date TEXT NOT NULL,
      user_id INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE,
      lang TEXT NOT NULL DEFAULT 'en',
      theme TEXT NOT NULL DEFAULT 'dark',
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  await ensureColumn("transactions", "user_id", "INTEGER");
  await migrateLegacyPreferencesSchema();
}

/* ================= AUTH ================= */

app.post("/api/auth/signup", async (req, res) => {
  try {
    const username = String(req.body.username || "").trim();
    const password = String(req.body.password || "");

    if (!isValidUsername(username)) {
      return res.status(400).json({
        message:
          "Username must be 3-30 characters and can contain letters, numbers, and underscores",
      });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ message: "Password must be 6-128 characters" });
    }

    const existingUser = await get(
      `SELECT id FROM users WHERE username = ?`,
      [username]
    );

    if (existingUser) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const passwordHash = hashPassword(password);

    const created = await run(
      `INSERT INTO users (username, password_hash, created_at) VALUES (?, ?, ?)`,
      [username, passwordHash, new Date().toISOString()]
    );

    await run(
      `INSERT OR IGNORE INTO preferences (user_id, lang, theme) VALUES (?, 'en', 'dark')`,
      [created.id]
    );

    const token = await createSession(created.id);
    setSessionCookie(res, token);

    res.status(201).json({ user: { id: created.id, username } });
  } catch (error) {
    res.status(500).json({ message: "Signup failed" });
  }
});

app.post("/api/auth/signin", async (req, res) => {
  try {
    const username = String(req.body.username || "").trim();
    const password = String(req.body.password || "");

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const user = await get(
      `SELECT id, username, password_hash FROM users WHERE username = ?`,
      [username]
    );

    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = await createSession(user.id);
    setSessionCookie(res, token);

    res.json({ user: { id: user.id, username: user.username } });
  } catch (error) {
    res.status(500).json({ message: "Signin failed" });
  }
});

/* ================= LOGOUT ================= */

app.post("/api/auth/logout", authMiddleware, async (req, res) => {
  try {
    await deleteSession(req.sessionToken);
    clearSessionCookie(res);
    res.json({ success: true });
  } catch {
    res.status(500).json({ message: "Logout failed" });
  }
});

app.get("/api/auth/me", authMiddleware, async (req, res) => {
  res.json({ user: req.user });
});

/* ================= TRANSACTIONS ================= */

app.get("/api/transactions", authMiddleware, async (req, res) => {
  try {
    const rows = await all(
      `SELECT id, t, c, a, cur, date
       FROM transactions
       WHERE user_id = ?
       ORDER BY id DESC`,
      [req.user.id]
    );

    res.json(rows);
  } catch {
    res.status(500).json({ message: "Failed to load transactions" });
  }
});

app.post("/api/transactions", authMiddleware, async (req, res) => {
  try {
    const { t, c, a, cur, date } = req.body;

    if (!t || !c || !a || !cur || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const result = await run(
      `INSERT INTO transactions (t, c, a, cur, date, user_id) VALUES (?, ?, ?, ?, ?, ?)`,
      [t, c, Number(a), cur, date, req.user.id]
    );

    const created = await get(
      `SELECT id, t, c, a, cur, date FROM transactions WHERE id = ? AND user_id = ?`,
      [result.id, req.user.id]
    );

    res.status(201).json(created);
  } catch {
    res.status(500).json({ message: "Failed to create transaction" });
  }
});

app.delete("/api/transactions/:id", authMiddleware, async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid transaction id" });
    }

    const result = await run(
      `DELETE FROM transactions WHERE id = ? AND user_id = ?`,
      [id, req.user.id]
    );

    if (!result.changes) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json({ success: true });
  } catch {
    res.status(500).json({ message: "Failed to delete transaction" });
  }
});

/* ================= PREFERENCES ================= */

app.get("/api/preferences", authMiddleware, async (req, res) => {
  try {
    let row = await get(
      `SELECT lang, theme FROM preferences WHERE user_id = ?`,
      [req.user.id]
    );

    if (!row) {
      await run(
        `INSERT INTO preferences (user_id, lang, theme) VALUES (?, 'en', 'dark')`,
        [req.user.id]
      );

      row = { lang: "en", theme: "dark" };
    }

    res.json(row);
  } catch {
    res.status(500).json({ message: "Failed to load preferences" });
  }
});

app.put("/api/preferences", authMiddleware, async (req, res) => {
  try {
    const { lang, theme } = req.body;

    const allowedLangs = ["en", "ur", "fr", "es"];
    const allowedThemes = ["dark", "light"];

    const safeLang = allowedLangs.includes(lang) ? lang : "en";
    const safeTheme = allowedThemes.includes(theme) ? theme : "dark";

    await run(
      `INSERT INTO preferences (user_id, lang, theme)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET lang = excluded.lang, theme = excluded.theme`,
      [req.user.id, safeLang, safeTheme]
    );

    res.json({ lang: safeLang, theme: safeTheme });
  } catch {
    res.status(500).json({ message: "Failed to save preferences" });
  }
});

/* ================= FRONTEND ================= */

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "expense.html"));
});

/* ================= START ================= */

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Expense Tracker server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  });