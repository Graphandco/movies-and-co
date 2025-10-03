"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Eye, Clock, Star } from "lucide-react";
import MoviePoster from "./MoviePoster";
import {
   addToFavorites,
   removeFromFavorites,
   markAsWatched,
   addToWatchlist,
   removeFromWatchlist,
} from "@/app/actions/movies";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

export default function MovieCard({
   movie,
   userMovieData = null,
   onUserDataUpdate,
}) {
   const { user } = useAuth();
   const [loading, setLoading] = useState(false);
   const [isFavorite, setIsFavorite] = useState(
      userMovieData?.is_favorite || false
   );
   const [isWatched, setIsWatched] = useState(
      userMovieData?.is_watched || false
   );
   const [isInWatchlist, setIsInWatchlist] = useState(
      userMovieData?.is_watchlist || false
   );

   // Synchroniser les états avec les données utilisateur
   useEffect(() => {
      setIsFavorite(userMovieData?.is_favorite || false);
      setIsWatched(userMovieData?.is_watched || false);
      setIsInWatchlist(userMovieData?.is_watchlist || false);
   }, [userMovieData]);

   const handleFavorite = async () => {
      if (!user) return;

      setLoading(true);
      try {
         if (isFavorite) {
            await removeFromFavorites(movie.id);
            setIsFavorite(false);
            onUserDataUpdate?.(movie.id, { is_favorite: false });
         } else {
            await addToFavorites(movie);
            setIsFavorite(true);
            onUserDataUpdate?.(movie.id, { is_favorite: true });
         }
      } catch (error) {
         console.error("Error toggling favorite:", error);
      } finally {
         setLoading(false);
      }
   };

   const handleWatched = async () => {
      if (!user) return;

      setLoading(true);
      try {
         await markAsWatched(movie);
         setIsWatched(true);
         onUserDataUpdate?.(movie.id, { is_watched: true });

         // Si marqué comme vu, on retire de la watchlist
         if (isInWatchlist) {
            await removeFromWatchlist(movie.id);
            setIsInWatchlist(false);
            onUserDataUpdate?.(movie.id, { is_watchlist: false });
         }
      } catch (error) {
         console.error("Error marking as watched:", error);
      } finally {
         setLoading(false);
      }
   };

   const handleWatchlist = async () => {
      if (!user) return;

      setLoading(true);
      try {
         if (isInWatchlist) {
            await removeFromWatchlist(movie.id);
            setIsInWatchlist(false);
            onUserDataUpdate?.(movie.id, { is_watchlist: false });
         } else {
            await addToWatchlist(movie);
            setIsInWatchlist(true);
            onUserDataUpdate?.(movie.id, { is_watchlist: true });
         }
      } catch (error) {
         console.error("Error toggling watchlist:", error);
      } finally {
         setLoading(false);
      }
   };

   const title = movie.title || movie.name;
   const releaseDate = movie.release_date || movie.first_air_date;
   const mediaType = movie.media_type || (movie.title ? "movie" : "tv");

   // URL pour la page de détails
   const detailsUrl = `/${mediaType}/${movie.id}`;

   return (
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
         {/* Image cliquable */}
         <Link href={detailsUrl} className="block">
            <div className="relative aspect-[2/3] overflow-hidden cursor-pointer">
               <MoviePoster
                  posterPath={movie.poster_path}
                  title={title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
               />

               {/* Badges */}
               <div className="absolute top-2 left-2 flex flex-col space-y-1">
                  {movie.vote_average > 0 && (
                     <Badge variant="secondary" className="text-xs">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        {movie.vote_average.toFixed(1)}
                     </Badge>
                  )}

                  <Badge variant="outline" className="text-xs capitalize">
                     {mediaType === "tv" ? "Série" : "Film"}
                  </Badge>

                  {isWatched && (
                     <Badge className="text-xs bg-green-600">
                        <Eye className="h-3 w-3 mr-1" />
                        Vu
                     </Badge>
                  )}
               </div>
            </div>
         </Link>

         <CardContent className="p-4 flex flex-col h-full">
            {/* Titre cliquable */}
            <Link href={detailsUrl}>
               <h3 className="font-semibold text-sm line-clamp-2 mb-2 hover:text-primary cursor-pointer">
                  {title}
               </h3>
            </Link>

            {releaseDate && (
               <p className="text-xs text-muted-foreground mb-2">
                  {new Date(releaseDate).getFullYear()}
               </p>
            )}

            {movie.overview && (
               <p className="text-xs text-muted-foreground line-clamp-2 mb-3 grow-1">
                  {movie.overview}
               </p>
            )}

            {/* Actions en bas de la carte */}
            {user && (
               <div className="flex items-center justify-center space-x-2 pt-2 border-t">
                  <Button
                     size="sm"
                     variant="ghost"
                     onClick={handleFavorite}
                     disabled={loading}
                     className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                  >
                     <Heart
                        className={`h-4 w-4 ${
                           isFavorite
                              ? "fill-red-500 text-red-500"
                              : "text-muted-foreground"
                        }`}
                     />
                  </Button>

                  <Button
                     size="sm"
                     variant="ghost"
                     onClick={handleWatched}
                     disabled={loading || isWatched}
                     className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600"
                  >
                     <Eye
                        className={`h-4 w-4 ${
                           isWatched
                              ? "fill-green-500 text-green-500"
                              : "text-muted-foreground"
                        }`}
                     />
                  </Button>

                  {!isWatched && (
                     <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleWatchlist}
                        disabled={loading}
                        className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600"
                     >
                        <Clock
                           className={`h-4 w-4 ${
                              isInWatchlist
                                 ? "fill-blue-500 text-blue-500"
                                 : "text-muted-foreground"
                           }`}
                        />
                     </Button>
                  )}
               </div>
            )}
         </CardContent>
      </Card>
   );
}
