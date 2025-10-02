import { getUserFavorites } from '@/app/actions/movies'
import MovieCard from '@/components/MovieCard'
import { Heart } from 'lucide-react'

export default async function FavoritesPage() {
  const favorites = await getUserFavorites()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center space-x-3 mb-8">
        <Heart className="h-8 w-8 text-red-500" />
        <h1 className="text-3xl font-bold">Mes Favoris</h1>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Aucun favori pour le moment</h2>
          <p className="text-muted-foreground">
            Explorez des films et séries et ajoutez-les à vos favoris !
          </p>
        </div>
      ) : (
        <>
          <p className="text-muted-foreground mb-6">
            {favorites.length} film{favorites.length > 1 ? 's' : ''} et série{favorites.length > 1 ? 's' : ''} dans vos favoris
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {favorites.map((favorite) => (
              <MovieCard 
                key={favorite.movie_id} 
                movie={{
                  id: favorite.movie_id,
                  title: favorite.movie_title,
                  name: favorite.movie_title,
                  poster_path: favorite.movie_poster,
                  overview: favorite.movie_overview,
                  release_date: favorite.movie_release_date,
                  first_air_date: favorite.movie_release_date,
                  media_type: favorite.movie_type
                }}
                userMovieData={favorite}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
