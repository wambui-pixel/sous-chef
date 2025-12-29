
import { SousChefClient } from "@/components/sous-chef-component"
import { ChefHat } from "lucide-react"

export default function AISousChefPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 md:py-20">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-orange-100 rounded-full mb-4">
            <ChefHat className="h-8 w-8 text-orange-600" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">AI Sous-Chef</h1>
          <p className="text-lg text-slate-600">Enter your ingredients and let AI craft the perfect recipe.</p>
        </header>

        <SousChefClient />
      </div>
    </main>
  )
}
