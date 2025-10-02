// Script de test pour vérifier la configuration TMDB
// Exécutez avec: node test-tmdb.js

require('dotenv').config({ path: '.env.local' })

const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
const TMDB_BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL

console.log('=== Test de configuration TMDB ===')
console.log('TMDB_BASE_URL:', TMDB_BASE_URL)
console.log('TMDB_API_KEY:', TMDB_API_KEY ? `${TMDB_API_KEY.substring(0, 8)}...` : 'NON DÉFINIE')

if (!TMDB_API_KEY) {
  console.error('❌ ERREUR: NEXT_PUBLIC_TMDB_API_KEY n\'est pas définie dans .env.local')
  process.exit(1)
}

if (!TMDB_BASE_URL) {
  console.error('❌ ERREUR: NEXT_PUBLIC_TMDB_BASE_URL n\'est pas définie dans .env.local')
  process.exit(1)
}

// Test d'une requête simple
async function testTMDB() {
  try {
    const url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=1`
    console.log('URL de test:', url.replace(TMDB_API_KEY, 'API_KEY_HIDDEN'))
    
    const response = await fetch(url)
    console.log('Status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Erreur TMDB:', response.status, errorText)
      return
    }
    
    const data = await response.json()
    console.log('✅ Succès! Nombre de films récupérés:', data.results?.length || 0)
    
    if (data.results && data.results.length > 0) {
      console.log('Premier film:', data.results[0].title)
    }
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message)
  }
}

testTMDB()
