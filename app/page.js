"use client";

import { useState, useEffect } from "react";
import { tmdbApi } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Film, Tv, TrendingUp } from "lucide-react";

export default function Home() {
   const { user } = useAuth();
   const [popularMovies, setPopularMovies] = useState([]);
   const [popularTVShows, setPopularTVShows] = useState([]);
   const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
   const [searchResults, setSearchResults] = useState([]);
   const [loading, setLoading] = useState(true);
   const [searchLoading, setSearchLoading] = useState(false);
   const [activeTab, setActiveTab] = useState("trending");

   useEffect(() => {
      const fetchInitialData = async () => {
         try {
            const [popular, tvShows, trending] = await Promise.all([
               tmdbApi.getPopularMovies(),
               tmdbApi.getPopularTVShows(),
               tmdbApi.getTrendingAll("week"), // Utilise les tendances au lieu de "now playing"
            ]);

            setPopularMovies(popular.results || []);
            setPopularTVShows(tvShows.results || []);
            setNowPlayingMovies(trending.results || []); // Renommage pour réutiliser la variable
         } catch (error) {
            console.error("Error fetching initial data:", error);
         } finally {
            setLoading(false);
         }
      };

      fetchInitialData();
   }, []);

   const handleSearch = async (query) => {
      if (!query) {
         setSearchResults([]);
         return;
      }

      setSearchLoading(true);
      try {
         const results = await tmdbApi.searchMulti(query);
         setSearchResults(results.results || []);
      } catch (error) {
         console.error("Error searching:", error);
         setSearchResults([]);
      } finally {
         setSearchLoading(false);
      }
   };

   if (loading) {
      return (
         <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[400px]">
               <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Chargement...</p>
               </div>
            </div>
         </div>
      );
   }

   return (
      <div className="container mx-auto px-4 py-8">
         {/* Hero Section */}
         <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
               Découvrez vos films et séries préférés
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
               Explorez, organisez et suivez tout ce que vous regardez
            </p>

            {/* Search Bar */}
            <div className="flex justify-center mb-8">
               <SearchBar onSearch={handleSearch} />
            </div>
         </div>

         {/* Search Results */}
         {searchResults.length > 0 && (
            <section className="mb-12">
               <h2 className="text-2xl font-bold mb-6">
                  Résultats de recherche
               </h2>
               {searchLoading ? (
                  <div className="flex justify-center py-8">
                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
               ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                     {searchResults.map((item) => (
                        <MovieCard
                           key={`${item.media_type}-${item.id}`}
                           movie={item}
                        />
                     ))}
                  </div>
               )}
            </section>
         )}

         {/* Content Tabs */}
         {searchResults.length === 0 && (
            <Tabs
               value={activeTab}
               onValueChange={setActiveTab}
               className="w-full"
            >
               <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger
                     value="trending"
                     className="flex items-center space-x-2"
                  >
                     <TrendingUp className="h-4 w-4" />
                     <span>Tendances</span>
                  </TabsTrigger>
                  <TabsTrigger
                     value="movies"
                     className="flex items-center space-x-2"
                  >
                     <Film className="h-4 w-4" />
                     <span>Films</span>
                  </TabsTrigger>
                  <TabsTrigger
                     value="tv"
                     className="flex items-center space-x-2"
                  >
                     <Tv className="h-4 w-4" />
                     <span>Séries</span>
                  </TabsTrigger>
               </TabsList>

               <TabsContent value="trending">
                  <section className="mb-12">
                     <h2 className="text-2xl font-bold mb-6">
                        Tendances de la semaine
                     </h2>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {nowPlayingMovies.slice(0, 12).map((movie) => (
                           <MovieCard
                              key={`${movie.media_type}-${movie.id}`}
                              movie={movie}
                           />
                        ))}
                     </div>
                  </section>
               </TabsContent>

               <TabsContent value="movies">
                  <section className="mb-12">
                     <h2 className="text-2xl font-bold mb-6">
                        Films populaires
                     </h2>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {popularMovies.slice(0, 18).map((movie) => (
                           <MovieCard key={movie.id} movie={movie} />
                        ))}
                     </div>
                  </section>
               </TabsContent>

               <TabsContent value="tv">
                  <section className="mb-12">
                     <h2 className="text-2xl font-bold mb-6">
                        Séries populaires
                     </h2>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {popularTVShows.slice(0, 18).map((show) => (
                           <MovieCard key={show.id} movie={show} />
                        ))}
                     </div>
                  </section>
               </TabsContent>
            </Tabs>
         )}

         {/* Welcome message for non-authenticated users */}
         {!user && (
            <div className="text-center py-12 bg-muted/50 rounded-lg mt-12">
               <h3 className="text-xl font-semibold mb-4">
                  Connectez-vous pour personnaliser votre expérience
               </h3>
               <p className="text-muted-foreground mb-6">
                  Sauvegardez vos favoris, marquez les films comme vus et créez
                  votre liste à regarder
               </p>
            </div>
         )}
      </div>
   );
}
