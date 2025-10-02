import { getUserWatched } from '@/app/actions/movies'
import MovieCard from '@/components/MovieCard'
import { Eye } from 'lucide-react'

export default async function WatchedPage() {
  const watched = await getUserWatched()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center space-x-3 mb-8">
        <Eye className="h-8 w-8 text-green-500" />
        <h1 className="text-3xl font-bold">Films et Séries Vus</h1>
      </div>

      {watched.length === 0 ? (
        <div className="text-center py-12">
          <Eye className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Aucun film ou série marqué comme vu</h2>
          <p className="text-muted-foreground">
            Marquez les films et séries que vous avez regardés pour les retrouver ici !
          </p>
        </div>
      ) : (
        <>
          <p className="text-muted-foreground mb-6">
            {watched.length} film{watched.length > 1 ? 's' : ''} et série{watched.length > 1 ? 's' : ''} vus
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {watched.map((movie) => (
              <MovieCard 
                key={movie.movie_id} 
                movie={{
                  id: movie.movie_id,
                  title: movie.movie_title,
                  name: movie.movie_title,
                  poster_path: movie.movie_poster,
                  overview: movie.movie_overview,
                  release_date: movie.movie_release_date,
                  first_air_date: movie.movie_release_date,
                  media_type: movie.movie_type
                }}
                userMovieData={movie}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
