"use client"

import ReactMarkdown from "react-markdown"
import { Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface RecipeDisplayProps {
    completion: string
    isLoading: boolean
}

export function RecipeDisplay({ completion, isLoading }: RecipeDisplayProps) {
    if (!completion && !isLoading) return null

    return (
        <Card className="mt-8 border-none shadow-lg bg-white overflow-hidden">
            <CardContent className="p-6 md:p-8">
                {isLoading && !completion ? (
                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
                        <p className="text-muted-foreground animate-pulse">Consulting the head chef...</p>
                    </div>
                ) : (
                    <div
                        className="prose prose-orange prose-slate max-w-none dark:prose-invert 
            prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
            prose-p:leading-relaxed prose-li:my-1 prose-ul:list-disc"
                    >
                        <ReactMarkdown>{completion}</ReactMarkdown>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
