"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
   Menubar,
   MenubarContent,
   MenubarItem,
   MenubarMenu,
   MenubarTrigger,
} from "@/components/ui/menubar";
import { LogIn, LogOut, Film, Heart, Eye, Clock } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";

export default function Header() {
   const { user, loading, signInWithGoogle, signOut } = useAuth();

   return (
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
         <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
               {/* Logo */}
               <Link href="/" className="flex items-center space-x-2">
                  {/* <Film className="h-6 w-6" /> */}
                  <Image
                     src="/logo.svg"
                     alt="Movies & Co"
                     width={24}
                     height={24}
                  />
                  <span className="text-xl font-bold">Movies & Co</span>
               </Link>

               {/* Navigation - Maintenant dans le Menubar */}

               {/* Theme Toggle & Auth */}
               <div className="flex items-center space-x-4">
                  <ThemeToggle />
                  {loading ? (
                     <div className="h-8 w-8 animate-pulse bg-muted rounded-full" />
                  ) : user ? (
                     <Menubar className="border-none bg-transparent p-0">
                        <MenubarMenu>
                           <MenubarTrigger className="flex items-center space-x-2 cursor-pointer bg-transparent border-none p-0 hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent">
                              <Avatar className="h-8 w-8">
                                 <AvatarImage
                                    src={user.user_metadata?.avatar_url}
                                    alt={
                                       user.user_metadata?.full_name ||
                                       user.email
                                    }
                                 />
                                 <AvatarFallback className="bg-primary text-primary-foreground">
                                    {(
                                       user.user_metadata?.full_name?.charAt(
                                          0
                                       ) || user.email?.charAt(0)
                                    )?.toUpperCase()}
                                 </AvatarFallback>
                              </Avatar>
                              <span className="hidden sm:inline text-sm font-medium">
                                 {user.user_metadata?.full_name ||
                                    user.email?.split("@")[0]}
                              </span>
                           </MenubarTrigger>
                           <MenubarContent align="end" className="w-48">
                              <MenubarItem asChild>
                                 <Link
                                    href="/favorites"
                                    className="flex items-center space-x-2"
                                 >
                                    <Heart className="h-4 w-4" />
                                    <span>Favoris</span>
                                 </Link>
                              </MenubarItem>
                              <MenubarItem asChild>
                                 <Link
                                    href="/watched"
                                    className="flex items-center space-x-2"
                                 >
                                    <Eye className="h-4 w-4" />
                                    <span>Vus</span>
                                 </Link>
                              </MenubarItem>
                              <MenubarItem asChild>
                                 <Link
                                    href="/watchlist"
                                    className="flex items-center space-x-2"
                                 >
                                    <Clock className="h-4 w-4" />
                                    <span>À voir</span>
                                 </Link>
                              </MenubarItem>
                              <MenubarItem
                                 onClick={signOut}
                                 className="flex items-center space-x-2 text-destructive focus:text-destructive"
                              >
                                 <LogOut className="h-4 w-4" />
                                 <span>Déconnexion</span>
                              </MenubarItem>
                           </MenubarContent>
                        </MenubarMenu>
                     </Menubar>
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
