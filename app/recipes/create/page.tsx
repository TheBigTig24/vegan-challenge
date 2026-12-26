"use client";

import Ingredient from "@/commponents/Ingredient";

export default function CreateRecipe() {


    return (<div className="w-100 flex flex-col items-center pt-12">
        <div className="w-[85%] px-1 py-2 overflow-y-auto">
            <h1 className="font-bold text-xl text-center">Add a Recipe!</h1>
            <div className="p-1">    
                <p>Recipe Name:</p>
                <input type="text" className="border border-gray-600 rounded-lg"></input>
            </div>
            <div className="flex flex-col justify-center p-1">
                <p>Ingredients:</p>
                <Ingredient />
                <button 
                    className="w-50 py-2 px-1 border border-gray-600 rounded-xl bg-green-300"
                >
                    + Add Ingredient
                </button>
            </div>
        </div>
    </div>)
}