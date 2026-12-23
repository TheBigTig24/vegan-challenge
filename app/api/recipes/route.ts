import { recipeService } from "@/app/services/recipe.service";
import { pool } from "@/lib/db";
import { withErrorHandler } from "@/lib/withErrorHandler";
import { NextRequest, NextResponse } from "next/server";


export const GET = withErrorHandler(async (req: NextRequest) => {
    // url params
    const searchParams = req.nextUrl.searchParams;
    const query = searchParams.get('filter')?.trim().toLowerCase();

    const recipes = await recipeService.getRecipes();

    return NextResponse.json(recipes);
});