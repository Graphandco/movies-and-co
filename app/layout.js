import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/Header";
import DebugAuth from "@/components/DebugAuth";

const geistSans = Geist({
   variable: "--font-geist-sans",
   subsets: ["latin"],
});

const geistMono = Geist_Mono({
   variable: "--font-geist-mono",
   subsets: ["latin"],
});

export const metadata = {
   title: "Movies & Co - Gérez vos films et séries",
   description: "Découvrez, organisez et suivez vos films et séries préférés",
};

export default function RootLayout({ children }) {
   return (
      <html lang="fr">
         <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            suppressHydrationWarning={true}
         >
            <ThemeProvider>
               <AuthProvider>
                  <Header />
                  <main className="min-h-screen">{children}</main>
                  {/* <DebugAuth /> */}
               </AuthProvider>
            </ThemeProvider>
         </body>
      </html>
   );
}
