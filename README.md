# ParkViz - Site Web Complet

Version web complète de l'application ParkViz de gestion intelligente du stationnement, construite avec React, TypeScript, Vite et Tailwind CSS.

## 🎯 Fonctionnalités

### Pages Publiques
- **Accueil** - Hero section avec présentation des fonctionnalités principales
- **À propos** - Présentation de la mission, vision et équipe
- **Contact** - Formulaire de contact avec différents sujets
- **Navigation** - Barre de navigation responsive avec menu mobile

### Authentification
- **Connexion** - Page de login avec email et mot de passe
- **Inscription** - Page de signup avec validation des données
- **Intégration OAuth** - Boutons Apple et Google (à connecter)

### Tableau de Bord Conducteur
- **Vue d'ensemble** - Statistiques (réservations actives, complétées, dépenses, note)
- **Mes réservations** - Liste complète des réservations avec statut
- **Mon profil** - Gestion des informations personnelles
- **Mes véhicules** - Enregistrement et gestion des véhicules

### Tableau de Bord Exploitant
- **Vue d'ensemble** - Statistiques en temps réel (places disponibles, revenus, taux d'occupation)
- **Analytiques** - Graphiques d'occupation par jour
- **Réservations** - Liste des réservations du jour
- **Tarification** - Gestion des tarifs (horaire, journalier, mensuel)
- **Paramètres** - Configuration du parking (nom, adresse, horaires)

### Recherche et Réservation
- **Recherche de parkings** - Filtrage par localisation, tri par distance/prix/évaluation
- **Détails du parking** - Affichage des places disponibles, tarifs, évaluations
- **Réservation** - Formulaire complet avec calcul automatique du prix
- **Résumé** - Affichage du prix total et conditions d'annulation

## 🛠️ Stack Technologique

- **Frontend Framework** - React 19 avec TypeScript
- **Build Tool** - Vite 7
- **Styling** - Tailwind CSS 3 avec PostCSS
- **Routing** - React Router v6
- **HTTP Client** - Axios (prêt à être intégré)
- **Package Manager** - npm

## 📁 Structure du Projet

```
parkviz-website/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Barre de navigation
│   │   └── Footer.tsx         # Pied de page
│   ├── pages/
│   │   ├── Home.tsx           # Page d'accueil
│   │   ├── About.tsx          # Page À propos
│   │   ├── Contact.tsx        # Page Contact
│   │   ├── Login.tsx          # Page de connexion
│   │   ├── Signup.tsx         # Page d'inscription
│   │   ├── ParkingSearch.tsx  # Recherche de parkings
│   │   ├── Reservation.tsx    # Page de réservation
│   │   ├── DriverDashboard.tsx    # Tableau de bord conducteur
│   │   └── OperatorDashboard.tsx  # Tableau de bord exploitant
│   ├── services/              # Services API (à implémenter)
│   ├── App.tsx                # Composant principal
│   ├── main.tsx               # Point d'entrée
│   └── index.css              # Styles globaux
├── public/                    # Fichiers statiques
├── dist/                      # Build production
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Installation et Démarrage

### Installation des dépendances
```bash
npm install
```

### Démarrage en développement
```bash
npm run dev
```
Le site sera accessible à `http://localhost:5173`

### Build pour production
```bash
npm run build
```

### Prévisualisation du build production
```bash
npm run preview
```

## 📋 Pages Disponibles

| Page | Route | Description |
|------|-------|-------------|
| Accueil | `/` | Page principale avec présentation |
| À propos | `/about` | Présentation de l'entreprise |
| Contact | `/contact` | Formulaire de contact |
| Connexion | `/login` | Page de connexion |
| Inscription | `/signup` | Page d'inscription |
| Recherche | `/parking-search` | Recherche et filtrage des parkings |
| Réservation | `/reservation` | Formulaire de réservation |
| Tableau de bord conducteur | `/driver-dashboard` | Gestion des réservations |
| Tableau de bord exploitant | `/operator-dashboard` | Gestion du parking |

## 🎨 Design et Couleurs

- **Couleur primaire** - `#0066CC` (Bleu)
- **Couleur secondaire** - `#FF6B35` (Orange)
- **Couleur sombre** - `#1a1a1a` (Noir)
- **Couleur claire** - `#f5f5f5` (Gris clair)

## 🔧 Fonctionnalités à Implémenter

### Backend Integration
- [ ] Connexion API pour l'authentification
- [ ] Récupération des parkings depuis la base de données
- [ ] Gestion des réservations
- [ ] Traitement des paiements Stripe
- [ ] Notifications en temps réel

### Améliorations UI/UX
- [ ] Animations et transitions
- [ ] Chargement des images optimisé
- [ ] Mode sombre
- [ ] Accessibilité améliorée
- [ ] Internationalisation (i18n)

### Fonctionnalités Avancées
- [ ] Géolocalisation et cartes interactives
- [ ] Avis et évaluations
- [ ] Système de notification
- [ ] Historique des transactions
- [ ] Gestion des promotions et codes promo

## 📱 Responsive Design

Le site est entièrement responsive et fonctionne sur:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🔐 Sécurité

- [ ] Validation des formulaires côté client et serveur
- [ ] Protection CSRF
- [ ] Stockage sécurisé des tokens
- [ ] HTTPS obligatoire
- [ ] Rate limiting sur les API

## 📊 Performance

- Build size: ~540KB (non minifié), ~141KB (gzip)
- Optimisations recommandées:
  - Code splitting avec React.lazy()
  - Lazy loading des images
  - Compression des assets
  - Caching des ressources statiques

## 🤝 Contribution

Pour contribuer au projet, veuillez:
1. Fork le repository
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

## 📧 Support

Pour toute question ou support, veuillez contacter: contact@parkviz.fr

## 🙏 Remerciements

Merci à tous les contributeurs et utilisateurs de ParkViz!
