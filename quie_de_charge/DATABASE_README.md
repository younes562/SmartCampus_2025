# Base de Données - Application de Suivi des Dépenses

## Structure de la Base de Données

Cette application utilise **localStorage** comme système de persistance des données. Voici la structure complète :

## Tables et Schémas

### 1. **Table "users"**
Stockage des utilisateurs de l'application
```json
{
  "id": number,           // Identifiant unique
  "name": string,         // Nom complet
  "email": string,        // Email (unique)
  "password": string,     // Mot de passe (en clair - pour demo)
  "createdAt": string     // Date de création (ISO)
}
```

### 2. **Table "expenses"**
Stockage des dépenses de tous les utilisateurs
```json
{
  "id": number,           // Identifiant unique
  "userId": number,       // ID de l'utilisateur
  "date": string,         // Date de la dépense (YYYY-MM-DD)
  "amount": number,       // Montant (float)
  "category": string,     // Catégorie
  "description": string,  // Description
  "createdAt": string     // Date de création (ISO)
}
```

### 3. **Session "currentUser"**
Stockage de l'utilisateur connecté
```json
{
  "id": number,
  "name": string,
  "email": string,
  "password": string,
  "createdAt": string
}
```

## Catégories Disponibles

- **alimentation** - Alimentation 🍽️
- **transport** - Transport 🚗
- **logement** - Logement 🏠
- **divertissement** - Divertissement 🎬
- **sante** - Santé 🏥
- **education** - Éducation 📚
- **autres** - Autres 📦

## Utilisateurs de Test

| Nom | Email | Mot de passe | ID |
|-----|-------|-------------|-----|
| Marie Dubois | marie.dubois@email.com | marie123 | 1 |
| Jean Martin | jean.martin@email.com | jean123 | 2 |
| Sophie Leroux | sophie.leroux@email.com | sophie123 | 3 |
| Pierre Durand | pierre.durand@email.com | pierre123 | 4 |
| Utilisateur Demo | demo@example.com | demo123 | 5 |

## Données d'Exemple

### Répartition des Dépenses par Utilisateur:
- **Marie Dubois** : 7 dépenses (~394€)
- **Jean Martin** : 7 dépenses (~1265€)
- **Sophie Leroux** : 7 dépenses (~602€)
- **Pierre Durand** : 6 dépenses (~769€)
- **Utilisateur Demo** : 3 dépenses (~85€)

### Répartition par Catégorie:
- **Alimentation** : 8 dépenses
- **Transport** : 6 dépenses
- **Logement** : 5 dépenses
- **Divertissement** : 6 dépenses
- **Santé** : 3 dépenses
- **Éducation** : 2 dépenses
- **Autres** : 1 dépense

## Utilisation

### 1. Initialisation Automatique
Le script `init-database.js` s'exécute automatiquement au chargement et initialise la base de données si elle n'existe pas.

### 2. Fonctions Disponibles
```javascript
// Initialiser la base de données complète
initializeCompleteDatabase();

// Réinitialiser toute la base de données
resetDatabase();

// Afficher les statistiques
showDatabaseStats();

// Exporter la base de données
exportDatabase();
```

### 3. Accès aux Données
```javascript
// Récupérer tous les utilisateurs
const users = JSON.parse(localStorage.getItem('users')) || [];

// Récupérer toutes les dépenses
const expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Récupérer l'utilisateur connecté
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
```

## Commandes Console

Pour utiliser les fonctions dans la console du navigateur :
```javascript
// Voir les statistiques
showDatabaseStats();

// Réinitialiser
resetDatabase();

// Réinitialiser avec données complètes
initializeCompleteDatabase();

// Exporter
exportDatabase();
```

## Clés localStorage

- `users` : Array des utilisateurs
- `expenses` : Array des dépenses
- `currentUser` : Utilisateur connecté
- `databaseInitialized` : Flag d'initialisation
- `demoDataLoaded` : Flag des données de demo

## Sécurité

⚠️ **Attention** : Cette base de données est conçue pour un environnement de développement/démonstration. En production, il faudrait :
- Chiffrer les mots de passe
- Utiliser une vraie base de données
- Implémenter une authentification sécurisée
- Ajouter la validation des données côté serveur

## Maintenance

### Sauvegarde
```javascript
exportDatabase(); // Télécharge un fichier JSON
```

### Restauration
1. Copier le contenu du fichier JSON de sauvegarde
2. Exécuter dans la console :
```javascript
resetDatabase();
// Puis coller et exécuter les données
```

### Nettoyage
```javascript
resetDatabase(); // Supprime toutes les données
```