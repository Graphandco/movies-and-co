import { getUserWatchlist } from "@/app/actions/movies";
import MovieGrid from "@/components/MovieGrid";
import { Clock } from "lucide-react";

export default async function WatchlistPage() {
   const watchlist = await getUserWatchlist();

   return (
      <div className="container mx-auto px-4 py-8">
         <div className="flex items-center space-x-3 mb-8">
            <Clock className="h-8 w-8 text-blue-500" />
            <h1 className="text-3xl font-bold">À Regarder</h1>
         </div>

         {watchlist.length === 0 ? (
            <div className="text-center py-12">
               <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
               <h2 className="text-xl font-semibold mb-2">
                  Votre liste à regarder est vide
               </h2>
               <p className="text-muted-foreground">
                  Ajoutez des films et séries que vous souhaitez regarder plus
                  tard !
               </p>
            </div>
         ) : (
            <>
               <p className="text-muted-foreground mb-6">
                  {watchlist.length} film{watchlist.length > 1 ? "s" : ""} et
                  série{watchlist.length > 1 ? "s" : ""} à regarder
               </p>

               <MovieGrid
                  movies={watchlist.map((movie) => ({
                     id: movie.movie_id,
                     title: movie.movie_title,
                     name: movie.movie_title,
                     poster_path: movie.movie_poster,
                     overview: movie.movie_overview,
                     release_date: movie.movie_release_date,
                     first_air_date: movie.movie_release_date,
                     media_type: movie.movie_type,
                  }))}
               />
            </>
         )}
      </div>
   );
}
