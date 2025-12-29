"use client"

import type React from "react"
import { useState } from "react"
import { X, Plus, ChefHat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface IngredientInputProps {
    onGenerate: (ingredients: string[]) => void
    isLoading: boolean
}

export function IngredientInput({ onGenerate, isLoading }: IngredientInputProps) {
    const [input, setInput] = useState("")
    const [ingredients, setIngredients] = useState<string[]>([])

    const addIngredient = () => {
        const trimmedInput = input.trim().toLowerCase()
        if (trimmedInput && !ingredients.includes(trimmedInput)) {
            setIngredients([...ingredients, trimmedInput])
            setInput("")
        }
    }

    const removeIngredient = (ingredient: string) => {
        setIngredients(ingredients.filter((i) => i !== ingredient))
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            e.preventDefault()
            addIngredient()
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex gap-2">
                <Input
                    placeholder="Add an ingredient (e.g. Tomato)"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    className="flex-1"
                />
                <Button onClick={addIngredient} variant="outline" size="icon" disabled={isLoading || !input.trim()}>
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                </Button>
            </div>

            {ingredients.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {ingredients.map((ingredient) => (
                        <Badge
                            key={ingredient}
                            variant="secondary"
                            className="px-3 py-1 flex items-center gap-1 text-sm bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200 transition-colors"
                        >
                            {ingredient}
                            <button
                                onClick={() => removeIngredient(ingredient)}
                                className="ml-1 hover:text-orange-600 focus:outline-none"
                            >
                                <X className="h-3 w-3" />
                                <span className="sr-only">Remove {ingredient}</span>
                            </button>
                        </Badge>
                    ))}
                </div>
            )}

            <Button
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-6 text-lg shadow-md transition-all active:scale-[0.98]"
                disabled={ingredients.length === 0 || isLoading}
                onClick={() => onGenerate(ingredients)}
            >
                <ChefHat className="mr-2 h-5 w-5" />
                {isLoading ? "Cooking up a recipe..." : "Generate Recipe"}
            </Button>
        </div>
    )
}
