import { tmdbApi, TMDB_IMAGE_BASE_URL } from "@/lib/tmdb";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Users, Film, Tv } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

// Fonction pour calculer l'âge
function calculateAge(birthDate, deathDate = null) {
   const birth = new Date(birthDate);
   const end = deathDate ? new Date(deathDate) : new Date();
   let age = end.getFullYear() - birth.getFullYear();
   const monthDiff = end.getMonth() - birth.getMonth();

   if (monthDiff < 0 || (monthDiff === 0 && end.getDate() < birth.getDate())) {
      age--;
   }

   return age;
}

export default async function PersonPage({ params }) {
   const { id } = params;

   try {
      // Récupérer les détails de la personne et ses crédits
      const [person, credits] = await Promise.all([
         tmdbApi.getPersonDetails(id),
         tmdbApi.getPersonCredits(id),
      ]);

      if (!person) {
         notFound();
      }

      const profileUrl = person.profile_path
         ? `${TMDB_IMAGE_BASE_URL.replace("w500", "w780")}${
              person.profile_path
           }`
         : "/placeholder-movie.jpg";

      // Séparer les films et séries, et trier par date (plus récent au plus ancien)
      const movies =
         credits.cast
            ?.filter((item) => item.media_type === "movie" && item.release_date)
            ?.sort(
               (a, b) => new Date(b.release_date) - new Date(a.release_date)
            )
            ?.slice(0, 12) || [];

      const tvShows =
         credits.cast
            ?.filter((item) => item.media_type === "tv" && item.first_air_date)
            ?.sort(
               (a, b) => new Date(b.first_air_date) - new Date(a.first_air_date)
            )
            ?.slice(0, 12) || [];

      // Obtenir les rôles de réalisateur/producteur
      const crewRoles =
         credits.crew
            ?.filter((item) =>
               ["Director", "Producer", "Executive Producer"].includes(item.job)
            )
            ?.sort((a, b) => b.popularity - a.popularity)
            ?.slice(0, 6) || [];

      return (
         <div className="min-h-screen">
            <div className="container mx-auto px-4 py-8">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Photo de profil */}
                  <div className="lg:col-span-1">
                     <Card className="overflow-hidden">
                        <img
                           src={profileUrl}
                           alt={person.name}
                           className="w-full h-auto"
                        />
                     </Card>

                     {/* Informations personnelles */}
                     <Card className="mt-6">
                        <CardContent className="p-6">
                           <h3 className="text-lg font-semibold mb-4">
                              Informations personnelles
                           </h3>
                           <div className="space-y-3 text-sm">
                              {person.birthday && (
                                 <div>
                                    <span className="font-medium flex items-center">
                                       <Calendar className="h-4 w-4 mr-2" />
                                       Naissance:
                                    </span>
                                    <span className="ml-6 text-muted-foreground">
                                       {new Date(
                                          person.birthday
                                       ).toLocaleDateString("fr-FR", {
                                          year: "numeric",
                                          month: "long",
                                          day: "numeric",
                                       })}
                                       <span className="ml-1">
                                          (
                                          {calculateAge(
                                             person.birthday,
                                             person.deathday
                                          )}{" "}
                                          ans
                                          {person.deathday ? " au décès" : ""})
                                       </span>
                                       {person.deathday && (
                                          <span>
                                             {" - "}
                                             {new Date(
                                                person.deathday
                                             ).toLocaleDateString("fr-FR", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                             })}
                                          </span>
                                       )}
                                    </span>
                                 </div>
                              )}

                              {person.place_of_birth && (
                                 <div>
                                    <span className="font-medium flex items-center">
                                       <MapPin className="h-4 w-4 mr-2" />
                                       Lieu de naissance:
                                    </span>
                                    <span className="ml-6 text-muted-foreground">
                                       {person.place_of_birth}
                                    </span>
                                 </div>
                              )}

                              {person.known_for_department && (
                                 <div>
                                    <span className="font-medium">
                                       Connu pour:
                                    </span>
                                    <span className="ml-2 text-muted-foreground">
                                       {person.known_for_department === "Acting"
                                          ? "Acteur/Actrice"
                                          : person.known_for_department ===
                                            "Directing"
                                          ? "Réalisateur"
                                          : person.known_for_department ===
                                            "Production"
                                          ? "Producteur"
                                          : person.known_for_department}
                                    </span>
                                 </div>
                              )}

                              {person.popularity && (
                                 <div>
                                    <span className="font-medium">
                                       Popularité:
                                    </span>
                                    <span className="ml-2 text-muted-foreground">
                                       {Math.round(person.popularity)}/100
                                    </span>
                                 </div>
                              )}
                           </div>
                        </CardContent>
                     </Card>
                  </div>

                  {/* Informations principales */}
                  <div className="lg:col-span-2 space-y-6">
                     <div className="space-y-6">
                        <h1 className="text-4xl font-bold mb-4">
                           {person.name}
                        </h1>

                        {/* Biographie */}
                        {person.biography && (
                           <Card>
                              <CardContent className="p-6">
                                 <h2 className="text-2xl font-semibold mb-4">
                                    Biographie
                                 </h2>
                                 <div className="text-muted-foreground leading-relaxed">
                                    {person.biography
                                       .split("\n")
                                       .map((paragraph, index) => (
                                          <p
                                             key={index}
                                             className="mb-4 last:mb-0"
                                          >
                                             {paragraph}
                                          </p>
                                       ))}
                                 </div>
                              </CardContent>
                           </Card>
                        )}

                        {/* Filmographie - Films */}
                        {movies.length > 0 && (
                           <Card>
                              <CardContent className="p-6">
                                 <h3 className="text-xl font-semibold mb-4 flex items-center">
                                    <Film className="h-5 w-5 mr-2" />
                                    Films populaires
                                 </h3>
                                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {movies.map((movie, index) => (
                                       <Link
                                          key={`${movie.id}-${index}`}
                                          href={`/movie/${movie.id}`}
                                          className="group"
                                       >
                                          <div className="space-y-2">
                                             <div className="aspect-[2/3] overflow-hidden rounded-lg">
                                                <img
                                                   src={
                                                      movie.poster_path
                                                         ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
                                                         : "/placeholder-movie.jpg"
                                                   }
                                                   alt={movie.title}
                                                   className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                />
                                             </div>
                                             <div>
                                                <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary">
                                                   {movie.title}
                                                </h4>
                                                {movie.character && (
                                                   <p className="text-xs text-muted-foreground line-clamp-1">
                                                      {movie.character}
                                                   </p>
                                                )}
                                                {movie.release_date && (
                                                   <p className="text-xs text-muted-foreground">
                                                      {new Date(
                                                         movie.release_date
                                                      ).getFullYear()}
                                                   </p>
                                                )}
                                             </div>
                                          </div>
                                       </Link>
                                    ))}
                                 </div>
                              </CardContent>
                           </Card>
                        )}

                        {/* Filmographie - Séries */}
                        {tvShows.length > 0 && (
                           <Card>
                              <CardContent className="p-6">
                                 <h3 className="text-xl font-semibold mb-4 flex items-center">
                                    <Tv className="h-5 w-5 mr-2" />
                                    Séries populaires
                                 </h3>
                                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {tvShows.map((show, index) => (
                                       <Link
                                          key={`${show.id}-${index}`}
                                          href={`/tv/${show.id}`}
                                          className="group"
                                       >
                                          <div className="space-y-2">
                                             <div className="aspect-[2/3] overflow-hidden rounded-lg">
                                                <img
                                                   src={
                                                      show.poster_path
                                                         ? `${TMDB_IMAGE_BASE_URL}${show.poster_path}`
                                                         : "/placeholder-movie.jpg"
                                                   }
                                                   alt={show.name}
                                                   className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                />
                                             </div>
                                             <div>
                                                <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary">
                                                   {show.name}
                                                </h4>
                                                {show.character && (
                                                   <p className="text-xs text-muted-foreground line-clamp-1">
                                                      {show.character}
                                                   </p>
                                                )}
                                                {show.first_air_date && (
                                                   <p className="text-xs text-muted-foreground">
                                                      {new Date(
                                                         show.first_air_date
                                                      ).getFullYear()}
                                                   </p>
                                                )}
                                             </div>
                                          </div>
                                       </Link>
                                    ))}
                                 </div>
                              </CardContent>
                           </Card>
                        )}

                        {/* Rôles de réalisateur/producteur */}
                        {crewRoles.length > 0 && (
                           <Card>
                              <CardContent className="p-6">
                                 <h3 className="text-xl font-semibold mb-4 flex items-center">
                                    <Users className="h-5 w-5 mr-2" />
                                    Autres rôles
                                 </h3>
                                 <div className="space-y-3">
                                    {crewRoles.map((role, index) => (
                                       <Link
                                          key={`${role.id}-${role.job}-${index}`}
                                          href={`/${role.media_type}/${role.id}`}
                                          className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                                       >
                                          <div className="w-16 h-24 flex-shrink-0 overflow-hidden rounded">
                                             <img
                                                src={
                                                   role.poster_path
                                                      ? `${TMDB_IMAGE_BASE_URL}${role.poster_path}`
                                                      : "/placeholder-movie.jpg"
                                                }
                                                alt={role.title || role.name}
                                                className="w-full h-full object-cover"
                                             />
                                          </div>
                                          <div className="flex-1 min-w-0">
                                             <h4 className="font-medium text-sm">
                                                {role.title || role.name}
                                             </h4>
                                             <p className="text-xs text-muted-foreground">
                                                {role.job === "Director"
                                                   ? "Réalisateur"
                                                   : role.job === "Producer"
                                                   ? "Producteur"
                                                   : role.job ===
                                                     "Executive Producer"
                                                   ? "Producteur exécutif"
                                                   : role.job}
                                             </p>
                                             <p className="text-xs text-muted-foreground">
                                                {role.release_date &&
                                                   new Date(
                                                      role.release_date
                                                   ).getFullYear()}
                                                {role.first_air_date &&
                                                   new Date(
                                                      role.first_air_date
                                                   ).getFullYear()}
                                             </p>
                                          </div>
                                       </Link>
                                    ))}
                                 </div>
                              </CardContent>
                           </Card>
                        )}
                     </div>
                  </div>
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
      console.error("Error fetching person details:", error);
      notFound();
   }
}
