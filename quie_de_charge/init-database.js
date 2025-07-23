// Script d'initialisation de la base de données complète
// Exécuter ce script pour charger toutes les données dans localStorage

function initializeCompleteDatabase() {
    // Données complètes pour la base de données
    const completeDatabase = {
        users: [
            {
                id: 1,
                name: "Marie Dubois",
                email: "marie.dubois@email.com",
                password: "marie123",
                createdAt: "2024-01-01T09:00:00.000Z"
            },
            {
                id: 2,
                name: "Jean Martin",
                email: "jean.martin@email.com",
                password: "jean123",
                createdAt: "2024-01-02T10:30:00.000Z"
            },
            {
                id: 3,
                name: "Sophie Leroux",
                email: "sophie.leroux@email.com",
                password: "sophie123",
                createdAt: "2024-01-03T14:15:00.000Z"
            },
            {
                id: 4,
                name: "Pierre Durand",
                email: "pierre.durand@email.com",
                password: "pierre123",
                createdAt: "2024-01-04T16:45:00.000Z"
            },
            {
                id: 5,
                name: "Utilisateur Demo",
                email: "demo@example.com",
                password: "demo123",
                createdAt: "2024-01-05T08:00:00.000Z"
            }
        ],
        expenses: [
            // Dépenses de Marie Dubois (userId: 1)
            {
                id: 1,
                userId: 1,
                date: "2024-01-15",
                amount: 85.50,
                category: "alimentation",
                description: "Courses hebdomadaires au supermarché",
                createdAt: "2024-01-15T18:30:00.000Z"
            },
            {
                id: 2,
                userId: 1,
                date: "2024-01-14",
                amount: 35.00,
                category: "transport",
                description: "Plein d'essence",
                createdAt: "2024-01-14T12:15:00.000Z"
            },
            {
                id: 3,
                userId: 1,
                date: "2024-01-13",
                amount: 120.00,
                category: "logement",
                description: "Facture électricité",
                createdAt: "2024-01-13T09:45:00.000Z"
            },
            {
                id: 4,
                userId: 1,
                date: "2024-01-12",
                amount: 25.00,
                category: "divertissement",
                description: "Cinéma avec amis",
                createdAt: "2024-01-12T20:30:00.000Z"
            },
            {
                id: 5,
                userId: 1,
                date: "2024-01-11",
                amount: 45.80,
                category: "sante",
                description: "Consultation médecin",
                createdAt: "2024-01-11T14:00:00.000Z"
            },
            {
                id: 24,
                userId: 1,
                date: "2024-02-01",
                amount: 67.30,
                category: "alimentation",
                description: "Courses hebdomadaires",
                createdAt: "2024-02-01T17:30:00.000Z"
            },
            {
                id: 25,
                userId: 1,
                date: "2024-02-02",
                amount: 15.80,
                category: "transport",
                description: "Parking centre-ville",
                createdAt: "2024-02-02T14:20:00.000Z"
            },

            // Dépenses de Jean Martin (userId: 2)
            {
                id: 6,
                userId: 2,
                date: "2024-01-15",
                amount: 125.50,
                category: "alimentation",
                description: "Courses mensuelles",
                createdAt: "2024-01-15T16:20:00.000Z"
            },
            {
                id: 7,
                userId: 2,
                date: "2024-01-14",
                amount: 45.00,
                category: "transport",
                description: "Carte de transport mensuelle",
                createdAt: "2024-01-14T08:30:00.000Z"
            },
            {
                id: 8,
                userId: 2,
                date: "2024-01-13",
                amount: 780.00,
                category: "logement",
                description: "Loyer mensuel",
                createdAt: "2024-01-13T10:00:00.000Z"
            },
            {
                id: 9,
                userId: 2,
                date: "2024-01-12",
                amount: 65.00,
                category: "divertissement",
                description: "Restaurant avec famille",
                createdAt: "2024-01-12T19:45:00.000Z"
            },
            {
                id: 10,
                userId: 2,
                date: "2024-01-11",
                amount: 35.50,
                category: "education",
                description: "Livre de formation",
                createdAt: "2024-01-11T11:20:00.000Z"
            },
            {
                id: 26,
                userId: 2,
                date: "2024-02-01",
                amount: 89.50,
                category: "alimentation",
                description: "Marché local",
                createdAt: "2024-02-01T09:30:00.000Z"
            },
            {
                id: 27,
                userId: 2,
                date: "2024-02-02",
                amount: 125.00,
                category: "sante",
                description: "Ophtalmo",
                createdAt: "2024-02-02T11:00:00.000Z"
            },

            // Dépenses de Sophie Leroux (userId: 3)
            {
                id: 11,
                userId: 3,
                date: "2024-01-15",
                amount: 95.75,
                category: "alimentation",
                description: "Courses bio",
                createdAt: "2024-01-15T17:15:00.000Z"
            },
            {
                id: 12,
                userId: 3,
                date: "2024-01-14",
                amount: 28.50,
                category: "transport",
                description: "Taxi pour aéroport",
                createdAt: "2024-01-14T06:30:00.000Z"
            },
            {
                id: 13,
                userId: 3,
                date: "2024-01-13",
                amount: 150.00,
                category: "logement",
                description: "Assurance habitation",
                createdAt: "2024-01-13T15:30:00.000Z"
            },
            {
                id: 14,
                userId: 3,
                date: "2024-01-12",
                amount: 89.00,
                category: "divertissement",
                description: "Concert",
                createdAt: "2024-01-12T21:00:00.000Z"
            },
            {
                id: 15,
                userId: 3,
                date: "2024-01-11",
                amount: 125.00,
                category: "sante",
                description: "Dentiste",
                createdAt: "2024-01-11T10:30:00.000Z"
            },
            {
                id: 28,
                userId: 3,
                date: "2024-02-01",
                amount: 35.60,
                category: "autres",
                description: "Cadeau anniversaire",
                createdAt: "2024-02-01T15:45:00.000Z"
            },
            {
                id: 29,
                userId: 3,
                date: "2024-02-02",
                amount: 78.90,
                category: "divertissement",
                description: "Théâtre",
                createdAt: "2024-02-02T20:30:00.000Z"
            },

            // Dépenses de Pierre Durand (userId: 4)
            {
                id: 16,
                userId: 4,
                date: "2024-01-15",
                amount: 156.80,
                category: "alimentation",
                description: "Courses pour la famille",
                createdAt: "2024-01-15T19:00:00.000Z"
            },
            {
                id: 17,
                userId: 4,
                date: "2024-01-14",
                amount: 75.00,
                category: "transport",
                description: "Réparation vélo",
                createdAt: "2024-01-14T13:45:00.000Z"
            },
            {
                id: 18,
                userId: 4,
                date: "2024-01-13",
                amount: 85.00,
                category: "logement",
                description: "Produits d'entretien",
                createdAt: "2024-01-13T11:15:00.000Z"
            },
            {
                id: 19,
                userId: 4,
                date: "2024-01-12",
                amount: 45.50,
                category: "divertissement",
                description: "Jeux vidéo",
                createdAt: "2024-01-12T16:30:00.000Z"
            },
            {
                id: 20,
                userId: 4,
                date: "2024-01-11",
                amount: 250.00,
                category: "education",
                description: "Formation en ligne",
                createdAt: "2024-01-11T09:15:00.000Z"
            },
            {
                id: 30,
                userId: 4,
                date: "2024-02-01",
                amount: 156.75,
                category: "logement",
                description: "Facture internet",
                createdAt: "2024-02-01T12:15:00.000Z"
            },

            // Dépenses de l'utilisateur Demo (userId: 5)
            {
                id: 21,
                userId: 5,
                date: "2024-01-15",
                amount: 45.50,
                category: "alimentation",
                description: "Courses de la semaine",
                createdAt: "2024-01-15T18:00:00.000Z"
            },
            {
                id: 22,
                userId: 5,
                date: "2024-01-14",
                amount: 25.00,
                category: "transport",
                description: "Ticket de métro",
                createdAt: "2024-01-14T08:45:00.000Z"
            },
            {
                id: 23,
                userId: 5,
                date: "2024-01-13",
                amount: 15.00,
                category: "divertissement",
                description: "Cinéma",
                createdAt: "2024-01-13T20:15:00.000Z"
            }
        ]
    };

    // Sauvegarder dans localStorage
    localStorage.setItem('users', JSON.stringify(completeDatabase.users));
    localStorage.setItem('expenses', JSON.stringify(completeDatabase.expenses));
    localStorage.setItem('databaseInitialized', 'true');

    console.log('Base de données initialisée avec succès !');
    console.log(`${completeDatabase.users.length} utilisateurs ajoutés`);
    console.log(`${completeDatabase.expenses.length} dépenses ajoutées`);
    
    return completeDatabase;
}

// Fonction pour réinitialiser la base de données
function resetDatabase() {
    localStorage.removeItem('users');
    localStorage.removeItem('expenses');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('databaseInitialized');
    localStorage.removeItem('demoDataLoaded');
    
    console.log('Base de données réinitialisée !');
}

// Fonction pour afficher les statistiques de la base de données
function showDatabaseStats() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    
    console.log('=== STATISTIQUES DE LA BASE DE DONNÉES ===');
    console.log(`Nombre d'utilisateurs: ${users.length}`);
    console.log(`Nombre total de dépenses: ${expenses.length}`);
    
    // Statistiques par utilisateur
    users.forEach(user => {
        const userExpenses = expenses.filter(expense => expense.userId === user.id);
        const totalAmount = userExpenses.reduce((sum, expense) => sum + expense.amount, 0);
        console.log(`${user.name}: ${userExpenses.length} dépenses, Total: ${totalAmount.toFixed(2)}€`);
    });
    
    // Statistiques par catégorie
    const categories = {};
    expenses.forEach(expense => {
        if (!categories[expense.category]) {
            categories[expense.category] = { count: 0, total: 0 };
        }
        categories[expense.category].count++;
        categories[expense.category].total += expense.amount;
    });
    
    console.log('\n=== STATISTIQUES PAR CATÉGORIE ===');
    Object.entries(categories).forEach(([category, stats]) => {
        console.log(`${category}: ${stats.count} dépenses, Total: ${stats.total.toFixed(2)}€`);
    });
}

// Fonction pour exporter la base de données
function exportDatabase() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    
    const exportData = {
        users: users,
        expenses: expenses,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'expense_tracker_database.json';
    link.click();
    
    console.log('Base de données exportée !');
}

// Initialiser automatiquement si pas déjà fait
if (!localStorage.getItem('databaseInitialized')) {
    initializeCompleteDatabase();
}

// Rendre les fonctions disponibles globalement
window.initializeCompleteDatabase = initializeCompleteDatabase;
window.resetDatabase = resetDatabase;
window.showDatabaseStats = showDatabaseStats;
window.exportDatabase = exportDatabase;