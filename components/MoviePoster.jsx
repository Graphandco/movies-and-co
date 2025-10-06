"use client";

import { useState } from "react";
import { TMDB_IMAGE_BASE_URL } from "@/lib/tmdb";

export default function MoviePoster({
   posterPath,
   title,
   className = "h-full w-full object-cover",
   size = "w500",
}) {
   const [imageError, setImageError] = useState(false);
   const [imageLoading, setImageLoading] = useState(true);

   const posterUrl =
      posterPath && !imageError
         ? `https://image.tmdb.org/t/p/${size}${posterPath}`
         : "/placeholder-movie.jpg";

   return (
      <div className="relative h-full">
         {imageLoading && (
            <div className="absolute inset-0 bg-muted animate-pulse rounded" />
         )}
         <img
            src={posterUrl}
            alt={title || "Movie poster"}
            className={className}
            onLoad={() => setImageLoading(false)}
            onError={() => {
               setImageError(true);
               setImageLoading(false);
            }}
            loading="lazy"
         />
      </div>
   );
}
