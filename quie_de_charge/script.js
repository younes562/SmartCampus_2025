// Gestionnaire d'application pour le suivi des dépenses
class ExpenseTracker {
    constructor() {
        this.currentUser = null;
        this.expenses = [];
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.initializeApp();
    }

    // Initialisation de l'application
    initializeApp() {
        this.bindEvents();
        this.checkAuthStatus();
        this.setCurrentDate();
    }

    // Liaison des événements
    bindEvents() {
        // Événements d'authentification
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));
        document.getElementById('showRegister').addEventListener('click', (e) => this.showRegisterForm(e));
        document.getElementById('showLogin').addEventListener('click', (e) => this.showLoginForm(e));
        document.getElementById('logoutBtn').addEventListener('click', () => this.handleLogout());

        // Événements de gestion des dépenses
        document.getElementById('expenseForm').addEventListener('submit', (e) => this.handleAddExpense(e));
        
        // Événements de filtrage
        document.getElementById('filterMonth').addEventListener('change', () => this.filterExpenses());
        document.getElementById('filterCategory').addEventListener('change', () => this.filterExpenses());
        document.getElementById('clearFilters').addEventListener('click', () => this.clearFilters());
    }

    // Vérification du statut d'authentification
    checkAuthStatus() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.loadUserExpenses();
            this.showMainSection();
        } else {
            this.showAuthSection();
        }
    }

    // Définir la date actuelle par défaut
    setCurrentDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('expenseDate').value = today;
    }

    // Gestion de la connexion
    handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');

        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.loadUserExpenses();
            this.showMainSection();
            this.showNotification('Connexion réussie !', 'success');
        } else {
            this.showNotification('Email ou mot de passe incorrect', 'error');
        }
    }

    // Gestion de l'inscription
    handleRegister(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');

        // Validations
        if (password !== confirmPassword) {
            this.showNotification('Les mots de passe ne correspondent pas', 'error');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            this.showNotification('Un compte avec cet email existe déjà', 'error');
            return;
        }

        // Création du nouvel utilisateur
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            createdAt: new Date().toISOString()
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));
        
        this.showNotification('Inscription réussie ! Vous pouvez maintenant vous connecter.', 'success');
        this.showLoginForm();
        e.target.reset();
    }

    // Gestion de la déconnexion
    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.expenses = [];
        this.showAuthSection();
        this.showNotification('Déconnexion réussie', 'info');
    }

    // Gestion de l'ajout de dépense
    handleAddExpense(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const expense = {
            id: Date.now(),
            userId: this.currentUser.id,
            date: formData.get('date'),
            amount: parseFloat(formData.get('amount')),
            category: formData.get('category'),
            description: formData.get('description') || '',
            createdAt: new Date().toISOString()
        };

        this.expenses.push(expense);
        this.saveExpenses();
        this.renderExpenses();
        this.updateStatistics();
        this.showNotification('Dépense ajoutée avec succès !', 'success');
        e.target.reset();
        this.setCurrentDate();
    }

    // Suppression d'une dépense
    deleteExpense(expenseId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette dépense ?')) {
            this.expenses = this.expenses.filter(expense => expense.id !== expenseId);
            this.saveExpenses();
            this.renderExpenses();
            this.updateStatistics();
            this.showNotification('Dépense supprimée', 'info');
        }
    }

    // Chargement des dépenses de l'utilisateur
    loadUserExpenses() {
        const allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
        this.expenses = allExpenses.filter(expense => expense.userId === this.currentUser.id);
        this.renderExpenses();
        this.updateStatistics();
    }

    // Sauvegarde des dépenses
    saveExpenses() {
        const allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
        const otherUsersExpenses = allExpenses.filter(expense => expense.userId !== this.currentUser.id);
        const updatedExpenses = [...otherUsersExpenses, ...this.expenses];
        localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
    }

    // Rendu des dépenses dans le tableau
    renderExpenses(expensesToRender = this.expenses) {
        const tbody = document.getElementById('expensesTableBody');
        tbody.innerHTML = '';

        if (expensesToRender.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">Aucune dépense trouvée</td></tr>';
            return;
        }

        // Tri des dépenses par date décroissante
        const sortedExpenses = expensesToRender.sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedExpenses.forEach(expense => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${this.formatDate(expense.date)}</td>
                <td>${expense.amount.toFixed(2)} €</td>
                <td><span class="category-badge category-${expense.category}">${this.getCategoryLabel(expense.category)}</span></td>
                <td>${expense.description}</td>
                <td>
                    <button class="delete-btn" onclick="app.deleteExpense(${expense.id})">
                        Supprimer
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // Filtrage des dépenses
    filterExpenses() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const selectedCategory = document.getElementById('filterCategory').value;

        let filteredExpenses = this.expenses;

        if (selectedMonth) {
            filteredExpenses = filteredExpenses.filter(expense => {
                const expenseMonth = new Date(expense.date).getMonth() + 1;
                return expenseMonth.toString().padStart(2, '0') === selectedMonth;
            });
        }

        if (selectedCategory) {
            filteredExpenses = filteredExpenses.filter(expense => expense.category === selectedCategory);
        }

        this.renderExpenses(filteredExpenses);
    }

    // Effacement des filtres
    clearFilters() {
        document.getElementById('filterMonth').value = '';
        document.getElementById('filterCategory').value = '';
        this.renderExpenses();
    }

    // Mise à jour des statistiques
    updateStatistics() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        // Dépenses du mois actuel
        const currentMonthExpenses = this.expenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
        });

        // Total du mois
        const monthlyTotal = currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
        document.getElementById('monthlyTotal').textContent = `${monthlyTotal.toFixed(2)} €`;

        // Calcul de la moyenne mensuelle
        const monthlyAverages = this.calculateMonthlyAverages();
        const averageAmount = monthlyAverages.length > 0 
            ? monthlyAverages.reduce((sum, avg) => sum + avg, 0) / monthlyAverages.length 
            : 0;
        document.getElementById('monthlyAverage').textContent = `${averageAmount.toFixed(2)} €`;

        // Nombre total de dépenses
        document.getElementById('expenseCount').textContent = this.expenses.length;
    }

    // Calcul des moyennes mensuelles
    calculateMonthlyAverages() {
        const monthlyTotals = {};
        
        this.expenses.forEach(expense => {
            const date = new Date(expense.date);
            const key = `${date.getFullYear()}-${date.getMonth()}`;
            
            if (!monthlyTotals[key]) {
                monthlyTotals[key] = 0;
            }
            monthlyTotals[key] += expense.amount;
        });

        return Object.values(monthlyTotals);
    }

    // Affichage des sections
    showAuthSection() {
        document.getElementById('auth-section').classList.remove('hidden');
        document.getElementById('main-section').classList.add('hidden');
    }

    showMainSection() {
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('main-section').classList.remove('hidden');
        document.getElementById('userName').textContent = this.currentUser.name;
    }

    showLoginForm(e) {
        if (e) e.preventDefault();
        document.getElementById('login-form').classList.remove('hidden');
        document.getElementById('register-form').classList.add('hidden');
    }

    showRegisterForm(e) {
        if (e) e.preventDefault();
        document.getElementById('login-form').classList.add('hidden');
        document.getElementById('register-form').classList.remove('hidden');
    }

    // Fonctions utilitaires
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    getCategoryLabel(category) {
        const labels = {
            'alimentation': 'Alimentation',
            'transport': 'Transport',
            'logement': 'Logement',
            'divertissement': 'Divertissement',
            'sante': 'Santé',
            'education': 'Éducation',
            'autres': 'Autres'
        };
        return labels[category] || category;
    }

    // Affichage des notifications
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialisation de l'application
const app = new ExpenseTracker();

// Fonctions globales pour les boutons
window.deleteExpense = (expenseId) => {
    app.deleteExpense(expenseId);
};

// Données de démonstration (optionnel)
function loadDemoData() {
    if (localStorage.getItem('demoDataLoaded')) return;

    const demoUser = {
        id: 1,
        name: 'Utilisateur Demo',
        email: 'demo@example.com',
        password: 'demo123',
        createdAt: new Date().toISOString()
    };

    const demoExpenses = [
        {
            id: 1,
            userId: 1,
            date: '2024-01-15',
            amount: 45.50,
            category: 'alimentation',
            description: 'Courses de la semaine',
            createdAt: new Date().toISOString()
        },
        {
            id: 2,
            userId: 1,
            date: '2024-01-14',
            amount: 25.00,
            category: 'transport',
            description: 'Ticket de métro',
            createdAt: new Date().toISOString()
        },
        {
            id: 3,
            userId: 1,
            date: '2024-01-13',
            amount: 15.00,
            category: 'divertissement',
            description: 'Cinéma',
            createdAt: new Date().toISOString()
        }
    ];

    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.push(demoUser);
    localStorage.setItem('users', JSON.stringify(users));

    const expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    expenses.push(...demoExpenses);
    localStorage.setItem('expenses', JSON.stringify(expenses));

    localStorage.setItem('demoDataLoaded', 'true');
}

// Chargement des données de démonstration
loadDemoData();