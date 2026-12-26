"use client";
import { Recipe } from "@/types/recipe";
import { useState } from "react";

interface RecipeSquareProps {
    data: Recipe;
}

export default function RecipeSquare(data: RecipeSquareProps) {

    const [name, setName] = useState<string>("Udon Noodles");
    const [creator, setCreator] = useState<string>("Caleb");

    return(
        <div className="flex flex-col gap-1 items-center w-75 p-1 border border-gray rounded-lg">
            <h2 className="font-bold">{name}</h2>
            <p>By: {creator}</p>
            <div style={{width: '75%', height: '150px'}} className="border">

            </div>
            <button className="m-2 p-2 border border-gray bg-green-300 rounded-xl">
                View Recipe
            </button>
        </div>
    )
}