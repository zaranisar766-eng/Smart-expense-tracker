# Smart Expense Tracker (Database Version)

This project now uses a real database with a backend API:

- Backend: Node.js + Express
- Database: SQLite (`data/expense.db`)
- Frontend: `expense.html`
- Auth: Signup, Signin validation, Logout (session cookie)

## Setup

1. Open terminal in project folder.
2. Install dependencies:

```bash
npm install
```

3. Run server:

```bash
npm start
```

4. Open in browser:

```text
http://localhost:3000
```

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/signin`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/transactions`
- `POST /api/transactions`
- `DELETE /api/transactions/:id`
- `GET /api/preferences`
- `PUT /api/preferences`

## Validation Rules

- Username: 3-30 characters, letters/numbers/underscore only
- Password: 6-128 characters
