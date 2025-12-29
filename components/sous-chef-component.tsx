"use client"

import { IngredientInput } from "@/components/ingredients-input"
import { RecipeDisplay } from "@/components/recipe-display"
import { useState } from "react"

export function SousChefClient() {
    const [completion, setCompletion] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async (ingredients: string[]) => {
        setIsLoading(true)
        setCompletion("")

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                body: JSON.stringify({ prompt: ingredients.join(", ") }),
            })

            if (!response.body) return
            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let done = false
            while (!done) {
                const { value, done: doneReading } = await reader.read()
                done = doneReading
                const chunkValue = decoder.decode(value, { stream: true })
                setCompletion((prev) => prev + chunkValue)
            }
        } catch (error) {
            console.error("Stream error:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                <IngredientInput onGenerate={handleGenerate} isLoading={isLoading} />
            </div>

            <RecipeDisplay completion={completion} isLoading={isLoading} />
        </>
    )
}
