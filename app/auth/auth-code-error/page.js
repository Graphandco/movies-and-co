import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function AuthCodeErrorPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-6" />
        
        <h1 className="text-2xl font-bold mb-4">
          Erreur d'authentification
        </h1>
        
        <p className="text-muted-foreground mb-6">
          Une erreur s'est produite lors de la connexion avec Google. 
          Veuillez réessayer.
        </p>
        
        <div className="space-y-4">
          <Button asChild className="w-full">
            <Link href="/">
              Retour à l'accueil
            </Link>
          </Button>
          
          <p className="text-sm text-muted-foreground">
            Si le problème persiste, contactez le support.
          </p>
        </div>
      </div>
    </div>
  )
}
