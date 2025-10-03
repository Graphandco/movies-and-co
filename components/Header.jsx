"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogIn, LogOut, Film, Heart, Eye, Clock } from "lucide-react";
import Link from "next/link";

export default function Header() {
   const { user, loading, signInWithGoogle, signOut } = useAuth();

   return (
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
         <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
               {/* Logo */}
               <Link href="/" className="flex items-center space-x-2">
                  <Film className="h-6 w-6" />
                  <span className="text-xl font-bold">Movies & Co</span>
               </Link>

               {/* Navigation */}
               {user && (
                  <nav className="hidden md:flex items-center space-x-6">
                     <Link
                        href="/favorites"
                        className="flex items-center space-x-1 text-sm font-medium hover:text-primary"
                     >
                        <Heart className="h-4 w-4" />
                        <span>Favoris</span>
                     </Link>
                     <Link
                        href="/watched"
                        className="flex items-center space-x-1 text-sm font-medium hover:text-primary"
                     >
                        <Eye className="h-4 w-4" />
                        <span>Vus</span>
                     </Link>
                     <Link
                        href="/watchlist"
                        className="flex items-center space-x-1 text-sm font-medium hover:text-primary"
                     >
                        <Clock className="h-4 w-4" />
                        <span>À voir</span>
                     </Link>
                  </nav>
               )}

               {/* Auth */}
               <div className="flex items-center space-x-4">
                  {loading ? (
                     <div className="h-8 w-8 animate-pulse bg-muted rounded-full" />
                  ) : user ? (
                     <div className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8">
                           <AvatarImage src={user.user_metadata?.avatar_url} />
                           <AvatarFallback>
                              {user.user_metadata?.full_name?.charAt(0) ||
                                 user.email?.charAt(0)}
                           </AvatarFallback>
                        </Avatar>
                        <Button
                           variant="ghost"
                           size="sm"
                           onClick={signOut}
                           className="flex items-center space-x-1"
                        >
                           <LogOut className="h-4 w-4" />
                           <span className="hidden sm:inline">Déconnexion</span>
                        </Button>
                     </div>
                  ) : (
                     <Button
                        onClick={signInWithGoogle}
                        className="flex items-center space-x-2"
                     >
                        <LogIn className="h-4 w-4" />
                        <span>Se connecter</span>
                     </Button>
                  )}
               </div>
            </div>
         </div>
      </header>
   );
}
