"use client";
import Navbar from "@/commponents/Navbar";
import RecipeSquare from "@/commponents/RecipeSquare";
import Search from "@/commponents/Search";
import { Recipe } from "@/types/recipe";
import { useEffect, useState } from "react";

export default function Home() {

  const [recipes, setRecipes] = useState<Recipe[]>();

  useEffect(() => {
    async function load() {

      try {
        const url = `/api/recipes`;

        const res = await fetch(url);
        const payload = (await res.json()) as Recipe[];

        console.log(payload);

        if (!res.ok) {
          throw new Error("Request failed.");
        }

        setRecipes(payload);
      } catch (error) {
        console.error("bruh");
      }
    } 
    load();
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Search />
      <div className="flex flex-col flex-grow-1 justify-start gap-2 pt-28">
        {recipes?.map((r, idx) => {
          return (
            <RecipeSquare data={r} key={idx} />
          )
        })}
      </div>
    </div>
  );
}
