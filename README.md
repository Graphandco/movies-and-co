# Movies & Co 🎬

Une application moderne de gestion de films et séries construite avec Next.js, Supabase et l'API TMDB.

## Fonctionnalités

- 🔍 **Recherche** de films et séries via l'API TMDB
- ❤️ **Favoris** - Sauvegardez vos films et séries préférés
- 👁️ **Films vus** - Marquez ce que vous avez déjà regardé
- ⏰ **Liste à regarder** - Planifiez vos prochains visionnages
- 🔐 **Authentification Google** via Supabase
- 📱 **Interface responsive** avec Tailwind CSS et shadcn/ui

## Technologies utilisées

- **Frontend**: Next.js 15, React 19, Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Base de données**: Supabase (PostgreSQL)
- **Authentification**: Supabase Auth avec Google OAuth
- **API**: The Movie Database (TMDB)
- **Déploiement**: Vercel (recommandé)

## Installation

1. **Cloner le projet**
   ```bash
   git clone <votre-repo>
   cd movies-and-co
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration des variables d'environnement**
   
   Créez un fichier `.env.local` à la racine du projet :
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

   # TMDB API
   NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
   NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
   NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
   ```

## Configuration Supabase

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Récupérez l'URL et la clé anonyme dans les paramètres du projet

### 2. Configurer l'authentification Google

1. Dans le dashboard Supabase, allez dans **Authentication > Providers**
2. Activez **Google** comme provider
3. Configurez les credentials OAuth Google :
   - Allez sur [Google Cloud Console](https://console.cloud.google.com)
   - Créez un nouveau projet ou sélectionnez un projet existant
   - Activez l'API Google+ 
   - Créez des credentials OAuth 2.0
   - Ajoutez les URLs de redirection :
     - `https://your-project.supabase.co/auth/v1/callback`
     - `http://localhost:3000/auth/callback` (pour le développement)

### 3. Créer la base de données

Exécutez le script SQL fourni dans `supabase-schema.sql` dans l'éditeur SQL de Supabase :

```sql
-- Le contenu du fichier supabase-schema.sql
```

## Configuration TMDB

1. Créez un compte sur [The Movie Database](https://www.themoviedb.org/)
2. Allez dans **Settings > API**
3. Demandez une clé API
4. Ajoutez la clé dans votre fichier `.env.local`

## Développement

```bash
# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

## Structure du projet

```
├── app/                    # App Router de Next.js
│   ├── actions/           # Server Actions
│   ├── auth/              # Routes d'authentification
│   ├── favorites/         # Page des favoris
│   ├── watched/           # Page des films vus
│   ├── watchlist/         # Page de la liste à regarder
│   └── page.js           # Page d'accueil
├── components/            # Composants React
│   ├── ui/               # Composants shadcn/ui
│   ├── Header.jsx        # En-tête avec navigation
│   ├── MovieCard.jsx     # Carte de film/série
│   └── SearchBar.jsx     # Barre de recherche
├── contexts/             # Contextes React
│   └── AuthContext.js    # Contexte d'authentification
├── lib/                  # Utilitaires
│   ├── supabase.js       # Client Supabase (client-side)
│   ├── supabase-server.js # Client Supabase (server-side)
│   ├── tmdb.js           # API TMDB
│   └── utils.js          # Utilitaires généraux
└── middleware.js         # Middleware Next.js
```

## Déploiement

### Vercel (Recommandé)

1. Connectez votre repository GitHub à Vercel
2. Ajoutez les variables d'environnement dans les paramètres Vercel
3. Déployez !

### Autres plateformes

L'application peut être déployée sur n'importe quelle plateforme supportant Next.js :
- Netlify
- Railway
- Render
- etc.

## Fonctionnalités à venir

- [ ] Système de notation personnelle
- [ ] Recommandations basées sur les goûts
- [ ] Partage de listes avec d'autres utilisateurs
- [ ] Notifications pour les nouvelles sorties
- [ ] Mode hors ligne
- [ ] Export des données

## Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## Licence

MIT License - voir le fichier [LICENSE](LICENSE) pour plus de détails.