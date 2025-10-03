const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
export const TMDB_IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

// Configuration de la langue (français par défaut, configurable via env)
const TMDB_LANGUAGE = process.env.NEXT_PUBLIC_TMDB_LANGUAGE || "fr-FR";

class TMDBApi {
   async fetchFromTMDB(endpoint) {
      // Construire l'URL avec les paramètres correctement
      const separator = endpoint.includes("?") ? "&" : "?";
      const languageParam = endpoint.includes("language=")
         ? ""
         : `&language=${TMDB_LANGUAGE}`;
      const url = `${TMDB_BASE_URL}${endpoint}${separator}api_key=${TMDB_API_KEY}${languageParam}`;

      // console.log('TMDB URL:', url) // Pour debug

      try {
         const response = await fetch(url);
         if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
         }
         return await response.json();
      } catch (error) {
         console.error("Error fetching from TMDB:", error);
         throw error;
      }
   }

   // Récupérer les films populaires
   async getPopularMovies(page = 1) {
      return this.fetchFromTMDB(`/movie/popular?page=${page}`);
   }

   // Récupérer les séries populaires
   async getPopularTVShows(page = 1) {
      return this.fetchFromTMDB(`/tv/popular?page=${page}`);
   }

   // Récupérer les dernières sorties films
   async getNowPlayingMovies(page = 1) {
      return this.fetchFromTMDB(`/movie/now_playing?page=${page}`);
   }

   // Récupérer les dernières sorties séries
   async getLatestTVShows(page = 1) {
      return this.fetchFromTMDB(`/tv/on_the_air?page=${page}`);
   }

   // Rechercher des films
   async searchMovies(query, page = 1) {
      return this.fetchFromTMDB(
         `/search/movie?query=${encodeURIComponent(query)}&page=${page}`
      );
   }

   // Rechercher des séries
   async searchTVShows(query, page = 1) {
      return this.fetchFromTMDB(
         `/search/tv?query=${encodeURIComponent(query)}&page=${page}`
      );
   }

   // Recherche multi (films et séries)
   async searchMulti(query, page = 1) {
      return this.fetchFromTMDB(
         `/search/multi?query=${encodeURIComponent(query)}&page=${page}`
      );
   }

   // Détails d'un film
   async getMovieDetails(movieId) {
      return this.fetchFromTMDB(`/movie/${movieId}`);
   }

   // Crédits d'un film (cast et crew)
   async getMovieCredits(movieId) {
      return this.fetchFromTMDB(`/movie/${movieId}/credits`);
   }

   // Détails d'une série
   async getTVShowDetails(tvId) {
      return this.fetchFromTMDB(`/tv/${tvId}`);
   }

   // Crédits d'une série (cast et crew)
   async getTVShowCredits(tvId) {
      return this.fetchFromTMDB(`/tv/${tvId}/credits`);
   }

   // Genres des films
   async getMovieGenres() {
      return this.fetchFromTMDB(`/genre/movie/list?language=${TMDB_LANGUAGE}`);
   }

   // Genres des séries
   async getTVGenres() {
      return this.fetchFromTMDB(`/genre/tv/list?language=${TMDB_LANGUAGE}`);
   }

   // Récupérer les films tendances
   async getTrendingMovies(timeWindow = "week", page = 1) {
      return this.fetchFromTMDB(`/trending/movie/${timeWindow}?page=${page}`);
   }

   // Récupérer les séries tendances
   async getTrendingTVShows(timeWindow = "week", page = 1) {
      return this.fetchFromTMDB(`/trending/tv/${timeWindow}?page=${page}`);
   }

   // Récupérer les tendances multi (films et séries)
   async getTrendingAll(timeWindow = "week", page = 1) {
      return this.fetchFromTMDB(`/trending/all/${timeWindow}?page=${page}`);
   }

   // Obtenir les détails d'une personne (acteur/réalisateur)
   async getPersonDetails(personId) {
      return this.fetchFromTMDB(`/person/${personId}`);
   }

   // Obtenir les crédits d'une personne (films et séries)
   async getPersonCredits(personId) {
      return this.fetchFromTMDB(`/person/${personId}/combined_credits`);
   }
}

export const tmdbApi = new TMDBApi();
