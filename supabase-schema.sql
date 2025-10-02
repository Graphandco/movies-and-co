-- Créer la table pour stocker les films/séries des utilisateurs
CREATE TABLE IF NOT EXISTS user_movies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  movie_id INTEGER NOT NULL,
  movie_title TEXT NOT NULL,
  movie_poster TEXT,
  movie_overview TEXT,
  movie_release_date DATE,
  movie_type TEXT CHECK (movie_type IN ('movie', 'tv')) DEFAULT 'movie',
  is_favorite BOOLEAN DEFAULT FALSE,
  is_watched BOOLEAN DEFAULT FALSE,
  is_watchlist BOOLEAN DEFAULT FALSE,
  watched_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Contrainte unique pour éviter les doublons
  UNIQUE(user_id, movie_id)
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_user_movies_user_id ON user_movies(user_id);
CREATE INDEX IF NOT EXISTS idx_user_movies_favorites ON user_movies(user_id, is_favorite) WHERE is_favorite = TRUE;
CREATE INDEX IF NOT EXISTS idx_user_movies_watched ON user_movies(user_id, is_watched) WHERE is_watched = TRUE;
CREATE INDEX IF NOT EXISTS idx_user_movies_watchlist ON user_movies(user_id, is_watchlist) WHERE is_watchlist = TRUE;

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour mettre à jour updated_at automatiquement
CREATE TRIGGER update_user_movies_updated_at 
    BEFORE UPDATE ON user_movies 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Activer RLS (Row Level Security)
ALTER TABLE user_movies ENABLE ROW LEVEL SECURITY;

-- Politique RLS : les utilisateurs ne peuvent voir que leurs propres données
CREATE POLICY "Users can view their own movies" ON user_movies
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own movies" ON user_movies
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own movies" ON user_movies
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own movies" ON user_movies
    FOR DELETE USING (auth.uid() = user_id);
