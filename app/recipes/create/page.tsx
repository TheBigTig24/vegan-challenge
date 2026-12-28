"use client";

import { Ingredient, type IngredientRowValue } from "@/commponents/Ingredient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useActionState, useState } from "react";

const makeIngredient = (): IngredientRowValue => ({
    id: crypto.randomUUID(),
    name: '',
    amount: '',
    unit: '',
});

export default function CreateRecipe() {

    const [recipeName, setRecipeName] = useState<string>('');
    const [ings, setIngs] = useState<IngredientRowValue[]>(() => [
        makeIngredient(),
        makeIngredient(),
        makeIngredient(),
    ]);

    const addIngredient = () => {
        setIngs((prev) => [...prev, makeIngredient()]);
    };

    const updateIngredient = (
        id: string,
        patch: Partial<Omit<IngredientRowValue, 'id'>>,
    ) => {
        setIngs((prev) =>
            prev.map((row) => (row.id === id ? { ...row, ...patch } : row )),
        );
    };

    const removeIngredient = (id: string) => {
        setIngs((prev) => 
            prev.length > 1 ? prev.filter((row) => row.id !== id) : prev,
        );
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
    }


    return (<div className="w-100 flex flex-col items-center pt-12">
        <form className="w-[85%] px-1 py-2 overflow-y-auto">
            <h1 className="font-bold text-xl text-center">Add a Recipe!</h1>

            {/* Recipe Name Input */}
            <div className="p-1">    
                <p>Recipe Name:</p>
                <input type="text" className="border border-gray-600 rounded-lg"></input>
            </div>

            {/* Ingredients Input */}
            <div className="flex flex-col justify-center p-1">
                <p>Ingredients:</p>
                <div className="flex flex-col gap-3">
                    {ings.map((row) => (
                        <Ingredient
                            key={row.id}
                            value={row}
                            onChange={(patch) => updateIngredient(row.id, patch)}
                            onRemove={() => removeIngredient(row.id)}
                            canRemove={ings.length > 1}
                        />
                    ))}
                </div>

                {/* Add more ingredients */}
                <button 
                    type="button"
                    className="w-50 py-2 px-1 border border-gray-600 rounded-xl bg-green-300 mx-auto mt-3"
                    onClick={addIngredient}
                >
                    <FontAwesomeIcon icon={faPlus} /> Add Ingredient
                </button>
            </div>

            <div className="w-[80vw] border border-gray-400 mx-auto my-4 border-b-0"></div>

            {/* Upload Image Input */}
            <button
                type="button"
                className="w-75 gap-2 py-2 flex flex-col mx-auto items-center border border-dashed border-gray-600 rounded-xl"
            >
                <FontAwesomeIcon icon={faUpload} size="xl" />
                <p>Add Image!</p>
            </button>

            <div className="w-[80vw] border border-gray-400 mx-auto my-4 border-b-0"></div>

            {/* Submit Button */}
            <div className="flex flex-row items-center justify-center">
                <button
                    type="button"
                    className="w-50 py-2 px-1 border border-gray-600 rounded-xl bg-green-300"
                >
                    Finish
                </button>
            </div>
        </form>
    </div>)
}