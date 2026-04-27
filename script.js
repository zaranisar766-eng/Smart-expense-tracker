// ===== LANGUAGE DATA =====
const translations = {
    en: {
        loginTitle:"Smart Expense Tracker",
        sidebarTitle:"Smart Expense Tracker",
        addTransaction:"+ Add Transaction",
        dashboard:"Dashboard",
        reports:"Reports",
        budgets:"Budgets",
        account:"Account",
        balance:"Balance",
        income:"Income",
        expense:"Expense",
        categoryDistribution:"Category Distribution",
        incomeVsExpense:"Income vs Expense",
        date:"Date",
        type:"Type",
        category:"Category",
        amount:"Amount",
        currency:"Currency",
        action:"Action",
        reportsTitle:"Reports",
        downloadPDF:"Download PDF",
        downloadExcel:"Download Excel",
        budgetsTitle:"Budgets",
        budgetCategory:"Category",
        budgetLimit:"Budget",
        budgetSpent:"Spent",
        budgetRemaining:"Remaining",
        goalsTitle: "Saving Goals",
        goalNamePlaceholder: "What are you saving for?",
        goalAmountPlaceholder: "Target amount",
        createGoal: "Create Goal",
        addMoney: "Add",
        goalCompleted: "Goal Completed",
        preferences:"Preferences",
        language:"Language",
        theme:"Theme",
        updateLanguage:"Update Language",
        updateTheme:"Update Theme",
        logout:"Logout",
        selectCategory:"Select Category",
        enterValid:"Enter valid data",
        Delete: "Delete"   
    },

    ur: {
        loginTitle:"سمارٹ اخراجات ٹریکر",
        sidebarTitle:"سمارٹ اخراجات ٹریکر",
        addTransaction:"+ ٹرانزیکشن شامل کریں",
        dashboard:"ڈیش بورڈ",
        reports:"رپورٹس",
        budgets:"بجٹس",
        account:"اکاؤنٹ",
        balance:"بیلنس",
        income:"آمدنی",
        expense:"اخراجات",
        categoryDistribution:"زمرہ بندی کا جائزہ",
        incomeVsExpense:"آمدنی بمقابلہ اخراجات",
        date:"تاریخ",
        type:"قسم",
        category:"زمرہ",
        amount:"رقم",
        currency:"کرنسی",
        action:"عمل",
        reportsTitle:"رپورٹس",
        downloadPDF:"پی ڈی ایف ڈاؤن لوڈ کریں",
        downloadExcel:"ایکسسل ڈاؤن لوڈ کریں",
        budgetsTitle:"بجٹس",
        budgetCategory:"زمرہ",
        budgetLimit:"بجٹ",
        budgetSpent:"خرچ شدہ",
        budgetRemaining:"بقیہ",
        goalsTitle: "سیونگ گولز",
        goalNamePlaceholder: "آپ کس کے لیے بچت کر رہے ہیں؟",
        goalAmountPlaceholder: "ہدف رقم",
        createGoal: "گول بنائیں",
        addMoney: "جمع کریں",
        goalCompleted: "گول مکمل ہوگیا",
        preferences:"ترجیحات",
        language:"زبان",
        theme:"تھیم",
        updateLanguage:"زبان اپ ڈیٹ کریں",
        updateTheme:"تھیم اپ ڈیٹ کریں",
        logout:"لاگ آؤٹ",
        selectCategory:"زمرہ منتخب کریں",
        enterValid:"صحیح ڈیٹا درج کریں",
        Delete: "حذف کریں"   
    },

    fr: {
        loginTitle:"Suivi des dépenses",
        sidebarTitle:"Suivi des dépenses",
        addTransaction:"+ Ajouter Transaction",
        dashboard:"Tableau de bord",
        reports:"Rapports",
        budgets:"Budgets",
        account:"Compte",
        balance:"Solde",
        income:"Revenu",
        expense:"Dépense",
        categoryDistribution:"Répartition par catégorie",
        incomeVsExpense:"Revenu vs Dépense",
        date:"Date",
        type:"Type",
        category:"Catégorie",
        amount:"Montant",
        currency:"Devise",
        action:"Action",
        reportsTitle:"Rapports",
        downloadPDF:"Télécharger PDF",
        downloadExcel:"Télécharger Excel",
        budgetsTitle:"Budgets",
        budgetCategory:"Catégorie",
        budgetLimit:"Budget",
        budgetSpent:"Dépensé",
        budgetRemaining:"Restant",
        goalsTitle: "Objectifs d’épargne",
        goalNamePlaceholder: "Pour quoi économisez-vous ?",
        goalAmountPlaceholder: "Montant cible",
        createGoal: "Créer un objectif",
        addMoney: "Ajouter",
        goalCompleted: "Objectif terminé",
        preferences:"Préférences",
        language:"Langue",
        theme:"Thème",
        updateLanguage:"Mettre à jour la langue",
        updateTheme:"Mettre à jour le thème",
        logout:"Se déconnecter",
        selectCategory:"Sélectionner Catégorie",
        enterValid:"Entrez des données valides",
        Delete: "Supprimer"   
    },

    es: {
        loginTitle:"Rastreador de Gastos Inteligente",
        sidebarTitle:"Rastreador de Gastos Inteligente",
        addTransaction:"+ Agregar Transacción",
        dashboard:"Tablero",
        reports:"Informes",
        budgets:"Presupuestos",
        account:"Cuenta",
        balance:"Saldo",
        income:"Ingresos",
        expense:"Gastos",
        categoryDistribution:"Distribución por Categoría",
        incomeVsExpense:"Ingresos vs Gastos",
        date:"Fecha",
        type:"Tipo",
        category:"Categoría",
        amount:"Cantidad",
        currency:"Moneda",
        action:"Acción",
        reportsTitle:"Informes",
        downloadPDF:"Descargar PDF",
        downloadExcel:"Descargar Excel",
        budgetsTitle:"Presupuestos",
        budgetCategory:"Categoría",
        budgetLimit:"Presupuesto",
        budgetSpent:"Gastado",
        budgetRemaining:"Restante",
        goalsTitle: "Metas de ahorro",
        goalNamePlaceholder: "¿Para qué ahorras?",
        goalAmountPlaceholder: "Cantidad objetivo",
        createGoal: "Crear meta",
        addMoney: "Agregar",
        goalCompleted: "Meta completada",
        preferences:"Preferencias",
        language:"Idioma",
        theme:"Tema",
        updateLanguage:"Actualizar Idioma",
        updateTheme:"Actualizar Tema",
        logout:"Cerrar sesión",
        selectCategory:"Seleccione Categoría",
        enterValid:"Ingrese datos válidos",
        Delete: "Eliminar"   
    }
};

// ===== DOM ELEMENTS =====
const loginPage = document.getElementById("loginPage");
const type = document.getElementById("type");
const cat = document.getElementById("cat");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");

const table = document.getElementById("table");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const pie = document.getElementById("pie");
const bar = document.getElementById("bar");
const app = document.getElementById("app");
const loginTitle = document.getElementById("loginTitle");
const sidebarTitle = document.getElementById("sidebarTitle");

const addTransactionBtn = document.getElementById("addTransactionBtn");
const dashboardLink = document.getElementById("dashboardLink");
const reportsLink = document.getElementById("reportsLink");
const budgetsLink = document.getElementById("budgetsLink");
const accountLink = document.getElementById("accountLink");

const balanceLabel = document.getElementById("balanceLabel");
const incomeLabel = document.getElementById("incomeLabel");
const expenseLabel = document.getElementById("expenseLabel");

const categoryChartTitle = document.getElementById("categoryChartTitle");
const barChartTitle = document.getElementById("barChartTitle");

const goalsTitle = document.getElementById("goalsTitle");
const goalsLink = document.getElementById("goalsLink");
const goalName = document.getElementById("goalName");
const goalAmount = document.getElementById("goalAmount");
const createGoalBtn = document.getElementById("createGoalBtn");
const loading = document.getElementById("loading");
const selectCategoryOption = document.getElementById("selectCategoryOption");

const thDate = document.getElementById("thDate");
const thType = document.getElementById("thType");
const thCategory = document.getElementById("thCategory");
const thAmount = document.getElementById("thAmount");
const thCurrency = document.getElementById("thCurrency");
const thAction = document.getElementById("thAction");

const downloadPDFBtn = document.getElementById("downloadPDFBtn");
const downloadExcelBtn = document.getElementById("downloadExcelBtn");

const budgetCat = document.getElementById("budgetCat");
const budgetLimit = document.getElementById("budgetLimit");
const budgetSpent = document.getElementById("budgetSpent");
const budgetRemaining = document.getElementById("budgetRemaining");

const preferencesLabel = document.getElementById("preferencesLabel");
const languageLabel = document.getElementById("languageLabel");
const themeLabel = document.getElementById("themeLabel");

const updateLanguageBtn = document.getElementById("updateLanguageBtn");
const updateThemeBtn = document.getElementById("updateThemeBtn");

const logoutBtn = document.getElementById("logoutBtn");
let data = [];
let budgets = JSON.parse(localStorage.getItem("budgets")) || {
  Shopping: 1000,
  Bills: 1000,
  Travel: 1000,
  Entertainment: 1000,
  Others: 1000
};
let currentLang = "en";
let currentTheme = "dark";

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!response.ok) {
    let message = `Request failed: ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData && errorData.message) message = errorData.message;
    } catch (e) {}
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

async function loadTransactions() {
  data = await apiRequest("/api/transactions");
}

async function loadPreferences() {
  const prefs = await apiRequest("/api/preferences");
  currentLang = prefs.lang || "en";
  currentTheme = prefs.theme || "dark";
  document.getElementById("language").value = currentLang;
  document.getElementById("theme").value = currentTheme;
  applyBodyClasses();
}

async function savePreferences() {
  const prefs = await apiRequest("/api/preferences", {
    method: "PUT",
    body: JSON.stringify({ lang: currentLang, theme: currentTheme })
  });
  currentLang = prefs.lang;
  currentTheme = prefs.theme;
}

function applyBodyClasses() {
  document.body.classList.remove("light", "rtl");
  if (currentTheme === "light") document.body.classList.add("light");
  if (currentLang === "ur") document.body.classList.add("rtl");
}

// ===== LOGIN FUNCTION =====
function getCredentials() {
  const username = String(document.getElementById("username").value || "").trim();
  const password = String(document.getElementById("password").value || "");
  return { username, password };
}

function showLogin() {
  loginPage.style.display = "flex";
  loginPage.classList.add("active");
  app.style.display = "none";
}

function showApp() {
  loginPage.classList.remove("active");
  loading.classList.add("active");
  setTimeout(() => {
    loginPage.style.display = "none";
    app.style.display = "flex";
    app.classList.add("active");
    loading.classList.remove("active");
  }, 350);
}

async function login(){
  const { username, password } = getCredentials();
  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  try {
    await apiRequest("/api/auth/signin", {
      method: "POST",
      body: JSON.stringify({ username, password })
    });
    await loadPreferences();
    await loadTransactions();
    showApp();
    render();
  } catch (error) {
    alert(error.message || "Signin failed");
    showLogin();
  }
}

async function signup(){
  const { username, password } = getCredentials();
  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  try {
    await apiRequest("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ username, password })
    });
    await loadPreferences();
    await loadTransactions();
    showApp();
    render();
    alert("Signup successful");
  } catch (error) {
    alert(error.message || "Signup failed");
    showLogin();
  }
}

// ===== SHOW SECTIONS =====
function show(id){
    const sections = ["dashboard","reports","budgets","account","goals"];

    sections.forEach(sec=>{
        const el = document.getElementById(sec);
        if(el) el.style.display="none";
    });

    const target = document.getElementById(id);
    if(target) target.style.display="block";

    closeModal();
}
// ===== MODAL FUNCTIONS =====
const modal = document.getElementById("modal");
function openModal(){modal.classList.add("active");}
function closeModal(){modal.classList.remove("active");}

// ===== ADD/DELETE TRANSACTION =====
async function add(){
let t = type.value,
    c = cat.value,
    a = Number(amount.value),
    cur = currency.value;  
    if(!a || !c){ alert(translations[currentLang].enterValid); return; }
  try {
    await apiRequest("/api/transactions", {
      method: "POST",
      body: JSON.stringify({ t, c, a, cur, date: new Date().toLocaleDateString() })
    });
    await loadTransactions();
    closeModal();
    render();
  } catch (error) {
    alert("Failed to save transaction");
  }
}
async function del(id){
  try {
    await apiRequest(`/api/transactions/${id}`, { method: "DELETE" });
    await loadTransactions();
    render();
  } catch (error) {
    alert("Failed to delete transaction");
  }
}

// ===== RENDER DASHBOARD =====
function render(){
    table.innerHTML="";

    const incomeEl = document.getElementById("income");
    const expenseEl = document.getElementById("expense");

    let totalIncome = 0;
    let totalExpense = 0;

    data.forEach((d)=>{
        if(d.t === "income"){
            totalIncome += Number(d.a);
        } else {
            totalExpense += Number(d.a);
        }

        table.innerHTML += `
        <tr>
            <td>${d.date}</td>
            <td>${d.t}</td>
            <td>${d.c}</td>
            <td>${d.a}</td>
            <td>${d.cur}</td>
            <td><button onclick="del(${d.id})">${translations[currentLang]?.Delete || "Delete"}</button></td>
        </tr>`;
    });

    balance.innerText = (totalIncome - totalExpense).toFixed(2);
    incomeEl.innerText = totalIncome.toFixed(2);
    expenseEl.innerText = totalExpense.toFixed(2);

    drawCharts();
    renderBudgets();
    renderGoals();
    translateUI();
}
// ===== CHARTS =====
let pieChart, barChart;
function drawCharts(){
    let totals={Shopping:0,Bills:0,Travel:0,Entertainment:0,Others:0};
    data.forEach(d=>{if(d.c){
  totals[d.c] = (totals[d.c] || 0) + Number(d.a);
}});
    
    let labels=Object.keys(totals), values=Object.values(totals);

    const isLight = document.body.classList.contains("light");
    const textColor = isLight ? "#111" : "#fff";

    if(pieChart) pieChart.destroy();
    pieChart = new Chart(pie,{
        type:"doughnut",
        data:{
            labels,
            datasets:[{
                data:values,
                backgroundColor:["#6366f1","#22c55e","#f87171","#fbbf24","#10b981"]
            }]
        },
        options:{
            responsive:true,
            maintainAspectRatio:false,
            plugins:{
                tooltip:{enabled:true},
                legend:{labels:{color:textColor}}
            }
        }
    });

    if(barChart) barChart.destroy();
    barChart = new Chart(bar,{
        type:"bar",
        data:{
            labels,
            datasets:[{
                label: translations[currentLang].amount,
                data:values,
                backgroundColor:"#22c55e"
            }]
        },
        options:{
            responsive:true,
            maintainAspectRatio:false,
            scales:{
                y:{
                    beginAtZero:true,
                    ticks:{color:textColor}
                },
                x:{
                    ticks:{color:textColor}
                }
            },
            plugins:{
                legend:{labels:{color:textColor}}
            }
        }
    });
}
// ===== BUDGETS =====
function renderBudgets(){
    const budgetTable=document.getElementById("budgetTable");
    budgetTable.innerHTML="";

    let spent={Shopping:0,Bills:0,Travel:0,Entertainment:0,Others:0};

    data.forEach(d=>{
        if(d.t==="expense") spent[d.c]=(spent[d.c]||0)+Number(d.a);
    });

    for(let cat in spent){
        let limit = budgets[cat] || 0;
        let remaining = (limit - spent[cat]).toFixed(2);

        let row=document.createElement("tr");

        row.innerHTML=`
            <td>${cat}</td>
            <td>
                <input type="number" value="${limit}" 
                onchange="updateBudget('${cat}', this.value)" 
                style="width:80px;padding:5px;border-radius:5px;">
            </td>
            <td>${spent[cat]}</td>
            <td>${remaining}</td>
        `;

       if (Number(remaining) < 0) {
    row.style.background = "rgba(239,68,68,0.3)";
}
        budgetTable.appendChild(row);
    }
}

// ===== REPORTS =====
async function downloadPDF(){
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(translations[currentLang].reportsTitle,14,20);
    doc.addImage(pie.toDataURL(),'PNG',14,30,80,60);
    doc.addImage(bar.toDataURL(),'PNG',110,30,80,60);
    let y=100; doc.setFontSize(12);
    data.forEach(d=>{
        doc.text(`${d.date} | ${d.t} | ${d.c} | ${d.a} | ${d.cur}`,14,y); y+=10;
        if(y>280){doc.addPage();y=20;}
    });
    doc.save("Finance_Report.pdf");
}
function downloadExcel(){
    let ws=XLSX.utils.json_to_sheet(data.map(d=>({Date:d.date,Type:d.t,Category:d.c,Amount:d.a,Currency:d.cur})));
    let wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,"Report");
    XLSX.writeFile(wb,"Finance_Report.xlsx");
}
function updateBudget(category, value){
    budgets[category] = Number(value);
    localStorage.setItem("budgets", JSON.stringify(budgets));
    renderBudgets();
}
// ===== THEME & LANGUAGE =====
async function changeTheme(){
  currentTheme=document.getElementById("theme").value;
  try {
    await savePreferences();
    applyBodyClasses();
    render();
  } catch (error) {
    alert("Failed to save theme");
  }
}
async function changeLanguage(){
    currentLang=document.getElementById("language").value;
  try {
    await savePreferences();
    applyBodyClasses();
    render();
     renderGoals();
     drawCharts();
  } catch (error) {
    alert("Failed to save language");
  }
}

// ===== TRANSLATE UI =====
function translateUI(){
    let t=translations[currentLang];
    thDate.innerText = t.date;
thType.innerText = t.type;
thCategory.innerText = t.category;
selectCategoryOption.innerText = t.selectCategory;
thAmount.innerText = t.amount;
thCurrency.innerText = t.currency;
thAction.innerText = t.action;
    loginTitle.innerText=t.loginTitle;
    sidebarTitle.innerText=t.sidebarTitle;
    addTransactionBtn.innerText=t.addTransaction;
    dashboardLink.innerText=t.dashboard;
    reportsLink.innerText=t.reports;
    budgetsLink.innerText=t.budgets;
    accountLink.innerText=t.account;
    balanceLabel.innerText=t.balance;
    incomeLabel.innerText=t.income;
    expenseLabel.innerText=t.expense;
    categoryChartTitle.innerText=t.categoryDistribution;
    barChartTitle.innerText=t.incomeVsExpense;

    const reportsTitle = document.getElementById("reportsTitle");
    const budgetsTitle = document.getElementById("budgetsTitle");

    reportsTitle.innerText = t.reportsTitle;
    budgetsTitle.innerText = t.budgetsTitle;

    downloadPDFBtn.innerText=t.downloadPDF;
    downloadExcelBtn.innerText=t.downloadExcel;

    budgetCat.innerText=t.budgetCategory;
    budgetLimit.innerText=t.budgetLimit;
    budgetSpent.innerText=t.budgetSpent;
    budgetRemaining.innerText=t.budgetRemaining;

    goalsTitle.innerText = t.goalsTitle;
    goalsLink.innerText = t.goalsTitle;

    goalName.placeholder = t.goalNamePlaceholder;
    goalAmount.placeholder = t.goalAmountPlaceholder;
    createGoalBtn.innerText = t.createGoal;

    preferencesLabel.innerText=t.preferences;
    languageLabel.innerText=t.language;
    themeLabel.innerText=t.theme;
    updateLanguageBtn.innerText=t.updateLanguage;
    updateThemeBtn.innerText=t.updateTheme;
    logoutBtn.innerText=t.logout;
}
// ===== LOGOUT =====
async function logout(){
    try {
        await apiRequest("/api/auth/logout", { method: "POST" });
    } catch (error) {}

    data = [];
    showLogin();
}

// ===== INITIAL LOAD =====
window.onload = async () => {
  showLogin();
  translateUI();

  try {
    const user = await apiRequest("/api/auth/me");

    if (!user || !user.username) {
      showLogin();
      return;
    }

    await loadPreferences();
    await loadTransactions();

    showApp();
    render();
  } catch (error) {
    console.log("User not logged in");
    showLogin();
  }
};

// ===== GOALS =====
let goals = JSON.parse(localStorage.getItem("goals")) || [];

// Save goals to localStorage
function saveGoals() {
  localStorage.setItem("goals", JSON.stringify(goals));
}

// Add new goal
function addGoal() {
  const name = document.getElementById("goalName").value;
  const amount = document.getElementById("goalAmount").value;

if (!name || !amount || amount <= 0) {
  alert(translations[currentLang].enterValid);
  return;
}
  goals.push({
    name,
    target: parseFloat(amount),
    saved: 0,
    completed: false
  });

  saveGoals();
  renderGoals();

  document.getElementById("goalName").value = "";
  document.getElementById("goalAmount").value = "";
}

// Add saving to a goal
function addSaving(index, value) {
  value = Number(value);
  if (!value || value <= 0) return;

  goals[index].saved += value;

  if (goals[index].saved >= goals[index].target && !goals[index].completed) {
    goals[index].completed = true;
    triggerCelebration();
  }

  saveGoals();
  renderGoals();
}

// Delete goal
function deleteGoal(index) {
  goals.splice(index, 1);
  saveGoals();
  renderGoals();
}

function renderGoals() {
    const list = document.getElementById("goalList");
    if (!list) return;

    list.innerHTML = "";

    goals.forEach((g, index) => {

let percent = g.target ? (g.saved / g.target) * 100 : 0;
if (percent > 100) percent = 100;

        list.innerHTML += `
            <div class="goal-card ${g.completed ? "completed" : ""}">
                
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <h3>🎯 ${g.name}</h3>

                    <button onclick="deleteGoal(${index})"
                        style="background:#ef4444;border:none;color:#fff;
                        padding:5px 10px;border-radius:6px;cursor:pointer;">
                        🗑
                    </button>
                </div>

                <p>${g.saved} / ${g.target}</p>

                <div class="progress-bar">
                    <div class="progress-fill" style="width:${percent}%"></div>
                </div>
                   <div class="add-money">
        <input type="number" id="save-${index}" placeholder="${translations[currentLang].addMoney}">
<button onclick="
addSaving(${index}, document.getElementById('save-${index}').value);
document.getElementById('save-${index}').value='';
">        ${translations[currentLang].addMoney}
    </button>
</div>

${g.completed ? `<p class="complete-text">🎉 ${translations[currentLang].goalCompleted}!</p>` : ""}
            </div>
        `;
    });
}

function triggerCelebration() {
    for (let i = 0; i < 25; i++) {
        const c = document.createElement("div");
        c.style.position = "fixed";
        c.style.width = "6px";
        c.style.height = "6px";
        c.style.background = `hsl(${Math.random()*360},100%,50%)`;
        c.style.left = Math.random() * window.innerWidth + "px";
        c.style.top = "-10px";
        c.style.zIndex = "9999";
        c.style.borderRadius = "50%";

        document.body.appendChild(c);

        let fall = setInterval(() => {
            c.style.top = c.offsetTop + 5 + "px";
            if (c.offsetTop > window.innerHeight) {
                clearInterval(fall);
                c.remove();
            }
        }, 20);
    }
}