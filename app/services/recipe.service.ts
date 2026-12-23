import type { Recipe } from "@/types/recipe";
import { recipeRepository } from "../repositories/recipe.repository";

export const recipeService = {
    async getRecipes(): Promise<Recipe[]> {
        return recipeRepository.findAll();
    }
}