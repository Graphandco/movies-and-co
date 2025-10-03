"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import MovieCard from "./MovieCard";
import {
   getUserFavorites,
   getUserWatched,
   getUserWatchlist,
} from "@/app/actions/movies";

export default function MovieGrid({ movies, className = "" }) {
   const { user } = useAuth();
   const [userMoviesData, setUserMoviesData] = useState([]);
   const [loading, setLoading] = useState(false);

   const fetchUserData = useCallback(async () => {
      if (!user) {
         setUserMoviesData([]);
         return;
      }

      setLoading(true);
      try {
         const [favorites, watched, watchlist] = await Promise.all([
            getUserFavorites(),
            getUserWatched(),
            getUserWatchlist(),
         ]);

         // Combiner toutes les données utilisateur
         const allUserData = [...favorites, ...watched, ...watchlist];

         // Créer un map pour un accès rapide
         const userDataMap = new Map();
         allUserData.forEach((item) => {
            const existing = userDataMap.get(item.movie_id) || {};
            userDataMap.set(item.movie_id, {
               ...existing,
               movie_id: item.movie_id,
               is_favorite: item.is_favorite || existing.is_favorite || false,
               is_watched: item.is_watched || existing.is_watched || false,
               is_watchlist:
                  item.is_watchlist || existing.is_watchlist || false,
            });
         });

         setUserMoviesData(Array.from(userDataMap.values()));
      } catch (error) {
         console.error("Error fetching user data:", error);
         setUserMoviesData([]);
      } finally {
         setLoading(false);
      }
   }, [user]);

   useEffect(() => {
      fetchUserData();
   }, [fetchUserData]);

   // Fonction pour trouver les données utilisateur pour un film
   const getUserMovieData = (movieId) => {
      return userMoviesData.find((data) => data.movie_id === movieId);
   };

   // Fonction pour mettre à jour les données utilisateur localement
   const updateUserMovieData = (movieId, updates) => {
      setUserMoviesData((prevData) => {
         const existingIndex = prevData.findIndex(
            (data) => data.movie_id === movieId
         );

         if (existingIndex >= 0) {
            // Mettre à jour l'entrée existante
            const newData = [...prevData];
            newData[existingIndex] = { ...newData[existingIndex], ...updates };
            return newData;
         } else {
            // Ajouter une nouvelle entrée
            return [...prevData, { movie_id: movieId, ...updates }];
         }
      });
   };

   return (
      <div
         className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 ${className}`}
      >
         {movies.map((movie) => (
            <MovieCard
               key={`${movie.media_type || "movie"}-${movie.id}`}
               movie={movie}
               userMovieData={getUserMovieData(movie.id)}
               onUserDataUpdate={updateUserMovieData}
            />
         ))}
      </div>
   );
}
