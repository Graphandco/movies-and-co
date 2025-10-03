import { tmdbApi, TMDB_IMAGE_BASE_URL } from "@/lib/tmdb";
import {
   getUserFavorites,
   getUserWatched,
   getUserWatchlist,
} from "@/app/actions/movies";
import MovieActions from "@/components/MovieActions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Calendar, Tv, Users } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function TVShowPage({ params }) {
   const { id } = params;

   try {
      // Récupérer les détails de la série et les crédits
      const [tvShow, credits] = await Promise.all([
         tmdbApi.getTVShowDetails(id),
         tmdbApi.getTVShowCredits(id),
      ]);

      if (!tvShow) {
         notFound();
      }

      // Récupérer les données utilisateur si connecté
      const [userFavorites, userWatched, userWatchlist] = await Promise.all([
         getUserFavorites(),
         getUserWatched(),
         getUserWatchlist(),
      ]);

      // Vérifier l'état de la série pour l'utilisateur
      const userMovieData =
         userFavorites.find((f) => f.movie_id === tvShow.id) ||
         userWatched.find((w) => w.movie_id === tvShow.id) ||
         userWatchlist.find((w) => w.movie_id === tvShow.id);

      const posterUrl = tvShow.poster_path
         ? `${TMDB_IMAGE_BASE_URL.replace("w500", "w780")}${tvShow.poster_path}`
         : "/placeholder-movie.jpg";

      const backdropUrl = tvShow.backdrop_path
         ? `https://image.tmdb.org/t/p/w1280${tvShow.backdrop_path}`
         : null;

      // Adapter les données pour MovieActions
      const movieData = {
         ...tvShow,
         title: tvShow.name,
         release_date: tvShow.first_air_date,
         media_type: "tv",
      };

      // Extraire les créateurs/producteurs et les acteurs principaux
      const creators = tvShow.created_by || [];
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
                           alt={tvShow.name}
                           className="w-full h-auto"
                        />
                     </Card>
                  </div>

                  {/* Informations principales */}
                  <div className="infos lg:col-span-2 space-y-6">
                     <div>
                        <h1 className="text-4xl font-bold mb-2">
                           {tvShow.name}
                        </h1>
                        {tvShow.tagline && (
                           <p className="text-xl text-muted-foreground italic mb-4">
                              "{tvShow.tagline}"
                           </p>
                        )}

                        {/* Badges et infos */}
                        <div className="flex flex-wrap gap-2 mb-4">
                           {tvShow.vote_average > 0 && (
                              <Badge variant="secondary" className="text-sm">
                                 <Star className="h-4 w-4 mr-1 fill-current" />
                                 {tvShow.vote_average.toFixed(1)}/10
                              </Badge>
                           )}

                           {tvShow.first_air_date && (
                              <Badge variant="secondary" className="text-sm">
                                 <Calendar className="h-4 w-4 mr-1" />
                                 {new Date(tvShow.first_air_date).getFullYear()}
                                 {tvShow.last_air_date &&
                                    tvShow.last_air_date !==
                                       tvShow.first_air_date &&
                                    ` - ${new Date(
                                       tvShow.last_air_date
                                    ).getFullYear()}`}
                              </Badge>
                           )}

                           {tvShow.number_of_seasons && (
                              <Badge variant="secondary" className="text-sm">
                                 <Tv className="h-4 w-4 mr-1" />
                                 {tvShow.number_of_seasons} saison
                                 {tvShow.number_of_seasons > 1 ? "s" : ""}
                              </Badge>
                           )}

                           {tvShow.number_of_episodes && (
                              <Badge variant="secondary" className="text-sm">
                                 {tvShow.number_of_episodes} épisode
                                 {tvShow.number_of_episodes > 1 ? "s" : ""}
                              </Badge>
                           )}

                           {tvShow.vote_count > 0 && (
                              <Badge variant="secondary" className="text-sm">
                                 <Users className="h-4 w-4 mr-1" />
                                 {tvShow.vote_count.toLocaleString()} votes
                              </Badge>
                           )}
                        </div>

                        {/* Genres */}
                        {tvShow.genres && tvShow.genres.length > 0 && (
                           <div className="flex flex-wrap gap-2 mb-4">
                              {tvShow.genres.map((genre) => (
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

                        {/* Statut */}
                        {tvShow.status && (
                           <div className="mb-4">
                              <Badge
                                 variant={
                                    tvShow.status === "Ended"
                                       ? "secondary"
                                       : "default"
                                 }
                                 className="text-sm"
                              >
                                 {tvShow.status === "Ended"
                                    ? "Terminée"
                                    : tvShow.status === "Returning Series"
                                    ? "En cours"
                                    : tvShow.status === "Canceled"
                                    ? "Annulée"
                                    : tvShow.status}
                              </Badge>
                           </div>
                        )}

                        {/* Actions utilisateur */}
                        <MovieActions
                           movie={movieData}
                           userMovieData={userMovieData}
                        />
                     </div>

                     {/* Synopsis */}
                     {tvShow.overview && (
                        <Card>
                           <CardContent className="p-6">
                              <h2 className="text-2xl font-semibold mb-4">
                                 Synopsis
                              </h2>
                              <p className="text-muted-foreground leading-relaxed">
                                 {tvShow.overview}
                              </p>
                           </CardContent>
                        </Card>
                     )}
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {/* Créateurs */}
                  {creators.length > 0 && (
                     <Card>
                        <CardContent className="p-6">
                           <h3 className="text-lg font-semibold mb-4 flex items-center">
                              <Users className="h-5 w-5 mr-2" />
                              Créateurs
                           </h3>
                           <div className="space-y-3">
                              {creators.map((creator) => (
                                 <Link
                                    key={creator.id}
                                    href={`/person/${creator.id}`}
                                    className="flex items-center space-x-4 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                                 >
                                    {creator.profile_path && (
                                       <img
                                          src={`https://image.tmdb.org/t/p/w185${creator.profile_path}`}
                                          alt={creator.name}
                                          className="w-16 h-16 rounded-full object-cover"
                                       />
                                    )}
                                    <div>
                                       <p className="font-medium hover:text-primary">
                                          {creator.name}
                                       </p>
                                       <p className="text-sm text-muted-foreground">
                                          Créateur
                                       </p>
                                    </div>
                                 </Link>
                              ))}
                           </div>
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

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {/* Détails techniques */}
                  <Card>
                     <CardContent className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Détails</h3>
                        <div className="space-y-2 text-sm">
                           {tvShow.original_name !== tvShow.name && (
                              <div>
                                 <span className="font-medium">
                                    Titre original:
                                 </span>
                                 <span className="ml-2 text-muted-foreground">
                                    {tvShow.original_name}
                                 </span>
                              </div>
                           )}

                           {tvShow.episode_run_time &&
                              tvShow.episode_run_time.length > 0 && (
                                 <div>
                                    <span className="font-medium">
                                       Durée épisode:
                                    </span>
                                    <span className="ml-2 text-muted-foreground">
                                       {tvShow.episode_run_time[0]} min
                                    </span>
                                 </div>
                              )}

                           {tvShow.origin_country &&
                              tvShow.origin_country.length > 0 && (
                                 <div>
                                    <span className="font-medium">
                                       Pays d'origine:
                                    </span>
                                    <span className="ml-2 text-muted-foreground">
                                       {tvShow.origin_country.join(", ")}
                                    </span>
                                 </div>
                              )}

                           {tvShow.original_language && (
                              <div>
                                 <span className="font-medium">
                                    Langue originale:
                                 </span>
                                 <span className="ml-2 text-muted-foreground">
                                    {tvShow.original_language.toUpperCase()}
                                 </span>
                              </div>
                           )}
                        </div>
                     </CardContent>
                  </Card>

                  {/* Production */}
                  {tvShow.production_companies &&
                     tvShow.production_companies.length > 0 && (
                        <Card>
                           <CardContent className="p-6">
                              <h3 className="text-lg font-semibold mb-4">
                                 Production
                              </h3>
                              <div className="space-y-2 text-sm">
                                 {tvShow.production_companies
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
      console.error("Error fetching TV show details:", error);
      notFound();
   }
}
