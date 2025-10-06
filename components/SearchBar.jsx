"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";

export default function SearchBar({
   onSearch,
   placeholder = "Rechercher des films et séries...",
}) {
   const [query, setQuery] = useState("");

   const handleSubmit = (e) => {
      e.preventDefault();
      if (query.trim()) {
         onSearch(query.trim());
      }
   };

   const handleClear = () => {
      setQuery("");
      onSearch("");
   };

   return (
      <form onSubmit={handleSubmit} className="relative flex w-full max-w-md">
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
               type="text"
               placeholder={placeholder}
               value={query}
               onChange={(e) => setQuery(e.target.value)}
               className="pl-10 pr-10 bg-white"
            />
            {query && (
               <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  className="absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2 p-0 hover:bg-transparent"
               >
                  <X className="h-4 w-4" />
               </Button>
            )}
         </div>
         <Button type="submit" className="ml-2">
            Rechercher
         </Button>
      </form>
   );
}
