"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

const AuthContext = createContext({});

export const useAuth = () => {
   const context = useContext(AuthContext);
   if (!context) {
      throw new Error("useAuth must be used within an AuthProvider");
   }
   return context;
};

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);
   const supabase = createClient();

   useEffect(() => {
      // Récupérer la session actuelle
      const getSession = async () => {
         const {
            data: { session },
         } = await supabase.auth.getSession();
         setUser(session?.user ?? null);
         setLoading(false);
      };

      getSession();

      // Écouter les changements d'authentification
      const {
         data: { subscription },
      } = supabase.auth.onAuthStateChange(async (event, session) => {
         setUser(session?.user ?? null);
         setLoading(false);
      });

      return () => subscription.unsubscribe();
   }, [supabase.auth]);

   // Connexion avec Google
   const signInWithGoogle = async () => {
      try {
         const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
               redirectTo: `${window.location.origin}/auth/callback`,
            },
         });
         if (error) {
            console.error("Error signing in with Google:", error);
            // Afficher un message d'erreur plus explicite
            if (error.message.includes("provider is not enabled")) {
               alert(
                  "L'authentification Google n'est pas configurée. Veuillez contacter l'administrateur."
               );
            }
            throw error;
         }
      } catch (error) {
         console.error("OAuth error:", error);
         throw error;
      }
   };

   // Déconnexion
   const signOut = async () => {
      const { error } = await supabase.auth.signOut();
      if (error) {
         console.error("Error signing out:", error);
         throw error;
      }
   };

   const value = {
      user,
      loading,
      signInWithGoogle,
      signOut,
   };

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
