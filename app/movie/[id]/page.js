import { tmdbApi, TMDB_IMAGE_BASE_URL } from "@/lib/tmdb";
import {
   getUserFavorites,
   getUserWatched,
   getUserWatchlist,
} from "@/app/actions/movies";
import MovieActions from "@/components/MovieActions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Calendar, Clock, Users } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function MoviePage({ params }) {
   const { id } = params;

   try {
      // Récupérer les détails du film et les crédits
      const [movie, credits] = await Promise.all([
         tmdbApi.getMovieDetails(id),
         tmdbApi.getMovieCredits(id),
      ]);

      if (!movie) {
         notFound();
      }

      // Récupérer les données utilisateur si connecté
      const [userFavorites, userWatched, userWatchlist] = await Promise.all([
         getUserFavorites(),
         getUserWatched(),
         getUserWatchlist(),
      ]);

      // Vérifier l'état du film pour l'utilisateur
      const userMovieData =
         userFavorites.find((f) => f.movie_id === movie.id) ||
         userWatched.find((w) => w.movie_id === movie.id) ||
         userWatchlist.find((w) => w.movie_id === movie.id);

      const posterUrl = movie.poster_path
         ? `${TMDB_IMAGE_BASE_URL.replace("w500", "w780")}${movie.poster_path}`
         : "/placeholder-movie.jpg";

      const backdropUrl = movie.backdrop_path
         ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
         : null;

      // Extraire le réalisateur et les acteurs principaux
      const director = credits?.crew?.find(
         (person) => person.job === "Director"
      );
      const cast = credits?.cast?.slice(0, 10) || []; // Top 10 acteurs

      return (
         <div className="min-h-screen">
            {/* Hero Section avec backdrop */}
            {backdropUrl && (
               <div
                  className="relative h-96 bg-cover bg-center"
                  style={{ backgroundImage: `url(${backdropUrl})` }}
               >
                  <div className="absolute inset-0 bg-black/60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
               </div>
            )}

            <div className="container mx-auto px-4 py-8">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 -mt-32 relative z-10">
                  {/* Poster */}
                  <div className="lg:col-span-1">
                     <Card className="overflow-hidden">
                        <img
                           src={posterUrl}
                           alt={movie.title}
                           className="w-full h-auto"
                        />
                     </Card>
                  </div>

                  {/* Informations principales */}
                  <div className="infos lg:col-span-2 space-y-6">
                     {/* Header */}
                     <div className="infos-header">
                        <h1 className="text-4xl font-bold mb-2">
                           {movie.title}
                        </h1>
                        {movie.tagline && (
                           <p className="text-xl text-muted-foreground italic mb-4">
                              "{movie.tagline}"
                           </p>
                        )}

                        {/* Badges et infos */}
                        <div className="flex flex-wrap gap-2 mb-4">
                           {movie.vote_average > 0 && (
                              <Badge variant="secondary" className="text-sm">
                                 <Star className="h-4 w-4 mr-1 fill-current" />
                                 {movie.vote_average.toFixed(1)}/10
                              </Badge>
                           )}

                           {movie.release_date && (
                              <Badge variant="secondary" className="text-sm">
                                 <Calendar className="h-4 w-4 mr-1" />
                                 {new Date(movie.release_date).getFullYear()}
                              </Badge>
                           )}

                           {movie.runtime && (
                              <Badge variant="secondary" className="text-sm">
                                 <Clock className="h-4 w-4 mr-1" />
                                 {Math.floor(movie.runtime / 60)}h{" "}
                                 {movie.runtime % 60}min
                              </Badge>
                           )}

                           {movie.vote_count > 0 && (
                              <Badge variant="secondary" className="text-sm">
                                 <Users className="h-4 w-4 mr-1" />
                                 {movie.vote_count.toLocaleString()} votes
                              </Badge>
                           )}
                        </div>

                        {/* Genres */}
                        {movie.genres && movie.genres.length > 0 && (
                           <div className="flex flex-wrap gap-2 mb-4">
                              {movie.genres.map((genre) => (
                                 <Badge
                                    key={genre.id}
                                    variant="default"
                                    className="text-sm"
                                 >
                                    {genre.name}
                                 </Badge>
                              ))}
                           </div>
                        )}

                        {/* Actions utilisateur */}
                        <MovieActions
                           movie={movie}
                           userMovieData={userMovieData}
                        />
                     </div>

                     {/* Synopsis */}
                     {movie.overview && (
                        <Card>
                           <CardContent className="p-6">
                              <h2 className="text-2xl font-semibold mb-4">
                                 Synopsis
                              </h2>
                              <p className="text-muted-foreground leading-relaxed">
                                 {movie.overview}
                              </p>
                           </CardContent>
                        </Card>
                     )}
                  </div>
               </div>
               <div className="crew grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  {/* Réalisateur */}
                  {director && (
                     <Card>
                        <CardContent className="p-6">
                           <h3 className="text-lg font-semibold mb-4 flex items-center">
                              <Users className="h-5 w-5 mr-2" />
                              Réalisateur
                           </h3>
                           <Link
                              href={`/person/${director.id}`}
                              className="flex items-center space-x-4 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                           >
                              {director.profile_path && (
                                 <img
                                    src={`https://image.tmdb.org/t/p/w185${director.profile_path}`}
                                    alt={director.name}
                                    className="w-16 h-16 rounded-full object-cover"
                                 />
                              )}
                              <div>
                                 <p className="font-medium hover:text-primary">
                                    {director.name}
                                 </p>
                                 <p className="text-sm text-muted-foreground">
                                    Réalisateur
                                 </p>
                              </div>
                           </Link>
                        </CardContent>
                     </Card>
                  )}

                  {/* Acteurs principaux */}
                  {cast.length > 0 && (
                     <Card>
                        <CardContent className="p-6">
                           <h3 className="text-lg font-semibold mb-4 flex items-center">
                              <Users className="h-5 w-5 mr-2" />
                              Acteurs principaux
                           </h3>
                           <div className="space-y-3 max-h-64 overflow-y-auto">
                              {cast.map((actor) => (
                                 <Link
                                    key={actor.id}
                                    href={`/person/${actor.id}`}
                                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                                 >
                                    {actor.profile_path ? (
                                       <img
                                          src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                                          alt={actor.name}
                                          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                                       />
                                    ) : (
                                       <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                          <Users className="h-6 w-6 text-muted-foreground" />
                                       </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                       <p className="font-medium text-sm truncate hover:text-primary">
                                          {actor.name}
                                       </p>
                                       <p className="text-xs text-muted-foreground truncate">
                                          {actor.character}
                                       </p>
                                    </div>
                                 </Link>
                              ))}
                           </div>
                        </CardContent>
                     </Card>
                  )}
               </div>
               <div className="grid-details grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  {/* Détails techniques */}
                  <Card className="grid-span-2">
                     <CardContent className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Détails</h3>
                        <div className="space-y-2 text-sm">
                           {movie.original_title !== movie.title && (
                              <div>
                                 <span className="font-medium">
                                    Titre original:
                                 </span>
                                 <span className="ml-2 text-muted-foreground">
                                    {movie.original_title}
                                 </span>
                              </div>
                           )}

                           {movie.status && (
                              <div>
                                 <span className="font-medium">Statut:</span>
                                 <span className="ml-2 text-muted-foreground">
                                    {movie.status}
                                 </span>
                              </div>
                           )}

                           {movie.budget > 0 && (
                              <div>
                                 <span className="font-medium">Budget:</span>
                                 <span className="ml-2 text-muted-foreground">
                                    ${movie.budget.toLocaleString()}
                                 </span>
                              </div>
                           )}

                           {movie.revenue > 0 && (
                              <div>
                                 <span className="font-medium">Recettes:</span>
                                 <span className="ml-2 text-muted-foreground">
                                    ${movie.revenue.toLocaleString()}
                                 </span>
                              </div>
                           )}
                        </div>
                     </CardContent>
                  </Card>

                  {/* Production */}
                  {movie.production_companies &&
                     movie.production_companies.length > 0 && (
                        <Card>
                           <CardContent className="p-6">
                              <h3 className="text-lg font-semibold mb-4">
                                 Production
                              </h3>
                              <div className="space-y-2 text-sm">
                                 {movie.production_companies
                                    .slice(0, 3)
                                    .map((company) => (
                                       <div
                                          key={company.id}
                                          className="text-muted-foreground"
                                       >
                                          {company.name}
                                       </div>
                                    ))}
                              </div>
                           </CardContent>
                        </Card>
                     )}
               </div>

               {/* Navigation */}
               <div className="mt-8 pt-8 border-t">
                  <Link href="/" className="text-primary hover:underline">
                     ← Retour à l'accueil
                  </Link>
               </div>
            </div>
         </div>
      );
   } catch (error) {
      console.error("Error fetching movie details:", error);
      notFound();
   }
}
