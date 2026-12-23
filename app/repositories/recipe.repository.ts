import { pool } from "@/lib/db";
import type { Recipe } from "@/types/recipe";
import { RowDataPacket } from "mysql2";

type RecipeRow = Recipe & RowDataPacket;

export const recipeRepository = {
    async findAll(): Promise<Recipe[]> {
        const [rows] = await pool.query<RecipeRow[]>(
            'SELECT * FROM recipes'
        );

        return rows;
    }
}