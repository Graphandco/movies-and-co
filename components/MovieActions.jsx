"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Eye, Clock } from "lucide-react";
import {
   addToFavorites,
   removeFromFavorites,
   markAsWatched,
   addToWatchlist,
   removeFromWatchlist,
} from "@/app/actions/movies";
import { useAuth } from "@/contexts/AuthContext";

export default function MovieActions({ movie, userMovieData = null }) {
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

   const handleFavorite = async () => {
      if (!user) return;

      setLoading(true);
      try {
         if (isFavorite) {
            await removeFromFavorites(movie.id);
            setIsFavorite(false);
         } else {
            await addToFavorites(movie);
            setIsFavorite(true);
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
         // Si marqué comme vu, on retire de la watchlist
         if (isInWatchlist) {
            await removeFromWatchlist(movie.id);
            setIsInWatchlist(false);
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
         } else {
            await addToWatchlist(movie);
            setIsInWatchlist(true);
         }
      } catch (error) {
         console.error("Error toggling watchlist:", error);
      } finally {
         setLoading(false);
      }
   };

   if (!user) {
      return (
         <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
               Connectez-vous pour ajouter ce contenu à vos listes
            </p>
         </div>
      );
   }

   return (
      <div className="flex flex-wrap gap-3">
         <Button
            onClick={handleFavorite}
            disabled={loading}
            variant={isFavorite ? "default" : "outline"}
            className={`flex items-center space-x-2 ${
               isFavorite
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : "hover:bg-red-50 hover:text-red-600 hover:border-red-600"
            }`}
         >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
            <span>
               {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            </span>
         </Button>

         <Button
            onClick={handleWatched}
            disabled={loading || isWatched}
            variant={isWatched ? "default" : "outline"}
            className={`flex items-center space-x-2 ${
               isWatched
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "hover:bg-green-50 hover:text-green-600 hover:border-green-600"
            }`}
         >
            <Eye className={`h-4 w-4 ${isWatched ? "fill-current" : ""}`} />
            <span>{isWatched ? "Déjà vu" : "Marquer comme vu"}</span>
         </Button>

         {!isWatched && (
            <Button
               onClick={handleWatchlist}
               disabled={loading}
               variant={isInWatchlist ? "default" : "outline"}
               className={`flex items-center space-x-2 ${
                  isInWatchlist
                     ? "bg-blue-600 hover:bg-blue-700 text-white"
                     : "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600"
               }`}
            >
               <Clock
                  className={`h-4 w-4 ${isInWatchlist ? "fill-current" : ""}`}
               />
               <span>
                  {isInWatchlist ? "Retirer de la liste" : "Ajouter à ma liste"}
               </span>
            </Button>
         )}
      </div>
   );
}
