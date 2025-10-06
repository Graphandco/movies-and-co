"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
   const { theme, toggleTheme } = useTheme();

   return (
      <Button
         variant="ghost"
         size="icon"
         onClick={toggleTheme}
         className="h-9 w-9"
         aria-label={theme === "light" ? "Activer le mode sombre" : "Activer le mode clair"}
      >
         {theme === "light" ? (
            <Moon className="h-4 w-4" />
         ) : (
            <Sun className="h-4 w-4" />
         )}
      </Button>
   );
}
