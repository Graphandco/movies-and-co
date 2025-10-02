'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

// Ajouter un film aux favoris
export async function addToFavorites(movieData) {
  try {
    const supabase = await createClient()
    
    // Vérifier l'authentification
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError) {
      console.error('Auth error:', authError)
      throw new Error(`Authentication error: ${authError.message}`)
    }
    
    if (!user) {
      throw new Error('User not authenticated')
    }

    console.log('Adding to favorites for user:', user.id, 'movie:', movieData.id)

    // Préparer les données
    const movieRecord = {
      user_id: user.id,
      movie_id: movieData.id,
      movie_title: movieData.title || movieData.name,
      movie_poster: movieData.poster_path,
      movie_overview: movieData.overview,
      movie_release_date: movieData.release_date || movieData.first_air_date,
      movie_type: movieData.media_type || (movieData.title ? 'movie' : 'tv'),
      is_favorite: true,
      updated_at: new Date().toISOString()
    }

    console.log('Movie record to insert:', movieRecord)

    const { data, error } = await supabase
      .from('user_movies')
      .upsert(movieRecord, {
        onConflict: 'user_id,movie_id',
        ignoreDuplicates: false
      })
      .select()

    if (error) {
      console.error('Database error adding to favorites:', error)
      throw new Error(`Database error: ${error.message}`)
    }

    console.log('Successfully added to favorites:', data)
    revalidatePath('/favorites')
    return { success: true }
    
  } catch (error) {
    console.error('Error in addToFavorites:', error)
    throw new Error(`Failed to add to favorites: ${error.message}`)
  }
}

// Retirer un film des favoris
export async function removeFromFavorites(movieId) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('User not authenticated')
  }

  const { error } = await supabase
    .from('user_movies')
    .update({ is_favorite: false })
    .eq('user_id', user.id)
    .eq('movie_id', movieId)

  if (error) {
    console.error('Error removing from favorites:', error)
    throw new Error('Failed to remove from favorites')
  }

  revalidatePath('/favorites')
  return { success: true }
}

// Marquer comme vu
export async function markAsWatched(movieData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('User not authenticated')
  }

  const { error } = await supabase
    .from('user_movies')
    .upsert({
      user_id: user.id,
      movie_id: movieData.id,
      movie_title: movieData.title,
      movie_poster: movieData.poster_path,
      movie_overview: movieData.overview,
      movie_release_date: movieData.release_date,
      movie_type: movieData.media_type || 'movie',
      is_watched: true,
      watched_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id,movie_id',
      ignoreDuplicates: false
    })

  if (error) {
    console.error('Error marking as watched:', error)
    throw new Error('Failed to mark as watched')
  }

  revalidatePath('/watched')
  return { success: true }
}

// Ajouter à la watchlist
export async function addToWatchlist(movieData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('User not authenticated')
  }

  const { error } = await supabase
    .from('user_movies')
    .upsert({
      user_id: user.id,
      movie_id: movieData.id,
      movie_title: movieData.title,
      movie_poster: movieData.poster_path,
      movie_overview: movieData.overview,
      movie_release_date: movieData.release_date,
      movie_type: movieData.media_type || 'movie',
      is_watchlist: true,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id,movie_id',
      ignoreDuplicates: false
    })

  if (error) {
    console.error('Error adding to watchlist:', error)
    throw new Error('Failed to add to watchlist')
  }

  revalidatePath('/watchlist')
  return { success: true }
}

// Retirer de la watchlist
export async function removeFromWatchlist(movieId) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('User not authenticated')
  }

  const { error } = await supabase
    .from('user_movies')
    .update({ is_watchlist: false })
    .eq('user_id', user.id)
    .eq('movie_id', movieId)

  if (error) {
    console.error('Error removing from watchlist:', error)
    throw new Error('Failed to remove from watchlist')
  }

  revalidatePath('/watchlist')
  return { success: true }
}

// Récupérer les favoris de l'utilisateur
export async function getUserFavorites() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return []
  }

  const { data, error } = await supabase
    .from('user_movies')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_favorite', true)
    .order('updated_at', { ascending: false })

  if (error) {
    console.error('Error fetching favorites:', error)
    return []
  }

  return data || []
}

// Récupérer les films vus de l'utilisateur
export async function getUserWatched() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return []
  }

  const { data, error } = await supabase
    .from('user_movies')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_watched', true)
    .order('watched_at', { ascending: false })

  if (error) {
    console.error('Error fetching watched movies:', error)
    return []
  }

  return data || []
}

// Récupérer la watchlist de l'utilisateur
export async function getUserWatchlist() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return []
  }

  const { data, error } = await supabase
    .from('user_movies')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_watchlist', true)
    .order('updated_at', { ascending: false })

  if (error) {
    console.error('Error fetching watchlist:', error)
    return []
  }

  return data || []
}
