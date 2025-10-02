// Script pour vérifier et configurer la base de données Supabase
// Exécutez avec: node setup-database.js

require('dotenv').config({ path: '.env.local' })
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Variables d\'environnement Supabase manquantes')
  console.log('Assurez-vous que .env.local contient:')
  console.log('NEXT_PUBLIC_SUPABASE_URL=...')
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=...')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function checkDatabase() {
  console.log('=== Vérification de la base de données Supabase ===')
  
  try {
    // Test de connexion
    console.log('🔍 Test de connexion...')
    const { data: { user } } = await supabase.auth.getUser()
    console.log('Utilisateur connecté:', user ? user.email : 'Aucun')
    
    // Vérifier si la table existe
    console.log('🔍 Vérification de la table user_movies...')
    const { data, error } = await supabase
      .from('user_movies')
      .select('count', { count: 'exact', head: true })
    
    if (error) {
      if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
        console.log('❌ La table user_movies n\'existe pas')
        console.log('\n📋 Pour créer la table, exécutez ce SQL dans votre dashboard Supabase:')
        console.log('👉 https://supabase.com/dashboard → SQL Editor\n')
        
        console.log(`-- Créer la table user_movies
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
    FOR DELETE USING (auth.uid() = user_id);`)
        
      } else {
        console.error('❌ Erreur lors de la vérification de la table:', error)
      }
    } else {
      console.log('✅ La table user_movies existe')
      console.log(`📊 Nombre d'enregistrements: ${data?.[0]?.count || 0}`)
    }
    
  } catch (error) {
    console.error('❌ Erreur:', error.message)
  }
}

checkDatabase()
