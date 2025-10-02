'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, Eye, Clock, Star } from 'lucide-react'
import MoviePoster from './MoviePoster'
import { addToFavorites, removeFromFavorites, markAsWatched, addToWatchlist, removeFromWatchlist } from '@/app/actions/movies'
import { useAuth } from '@/contexts/AuthContext'

export default function MovieCard({ movie, userMovieData = null }) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [isFavorite, setIsFavorite] = useState(userMovieData?.is_favorite || false)
  const [isWatched, setIsWatched] = useState(userMovieData?.is_watched || false)
  const [isInWatchlist, setIsInWatchlist] = useState(userMovieData?.is_watchlist || false)

  const handleFavorite = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      if (isFavorite) {
        await removeFromFavorites(movie.id)
        setIsFavorite(false)
      } else {
        await addToFavorites(movie)
        setIsFavorite(true)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleWatched = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      await markAsWatched(movie)
      setIsWatched(true)
      // Si marqué comme vu, on retire de la watchlist
      if (isInWatchlist) {
        await removeFromWatchlist(movie.id)
        setIsInWatchlist(false)
      }
    } catch (error) {
      console.error('Error marking as watched:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleWatchlist = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      if (isInWatchlist) {
        await removeFromWatchlist(movie.id)
        setIsInWatchlist(false)
      } else {
        await addToWatchlist(movie)
        setIsInWatchlist(true)
      }
    } catch (error) {
      console.error('Error toggling watchlist:', error)
    } finally {
      setLoading(false)
    }
  }

  const title = movie.title || movie.name
  const releaseDate = movie.release_date || movie.first_air_date
  const mediaType = movie.media_type || (movie.title ? 'movie' : 'tv')

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-[2/3] overflow-hidden">
        <MoviePoster
          posterPath={movie.poster_path}
          title={title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
        
        {/* Overlay avec les actions */}
        {user && (
          <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant={isFavorite ? "default" : "secondary"}
                onClick={handleFavorite}
                disabled={loading}
                className="h-8 w-8 p-0"
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              </Button>
              
              {!isWatched && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleWatched}
                  disabled={loading}
                  className="h-8 w-8 p-0"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              )}
              
              {!isWatched && (
                <Button
                  size="sm"
                  variant={isInWatchlist ? "default" : "secondary"}
                  onClick={handleWatchlist}
                  disabled={loading}
                  className="h-8 w-8 p-0"
                >
                  <Clock className={`h-4 w-4 ${isInWatchlist ? 'fill-current' : ''}`} />
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          {movie.vote_average > 0 && (
            <Badge variant="secondary" className="text-xs">
              <Star className="h-3 w-3 mr-1 fill-current" />
              {movie.vote_average.toFixed(1)}
            </Badge>
          )}
          
          <Badge variant="outline" className="text-xs capitalize">
            {mediaType === 'tv' ? 'Série' : 'Film'}
          </Badge>
          
          {isWatched && (
            <Badge className="text-xs bg-green-600">
              <Eye className="h-3 w-3 mr-1" />
              Vu
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-sm line-clamp-2 mb-2">
          {title}
        </h3>
        
        {releaseDate && (
          <p className="text-xs text-muted-foreground mb-2">
            {new Date(releaseDate).getFullYear()}
          </p>
        )}
        
        {movie.overview && (
          <p className="text-xs text-muted-foreground line-clamp-3">
            {movie.overview}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
