"use client";
import { MEASUREMENT_UNITS, UnitCategory } from "@/app/constants/units";
import { ChangeEvent, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX } from "@fortawesome/free-solid-svg-icons";

const CATEGORY_LABELS: Record<UnitCategory, string> = {
    volume: 'Volume',
    weight: 'Weight',
    count: 'Count',
};

interface UnitSelectProps {
    value: string;
    onChange: (value: string) => void;
}

export type IngredientRowValue = {
    id: string;
    name: string;
    amount: string;
    unit: string;
};

type IngredientProps = {
    value: IngredientRowValue;
    onChange: (patch: Partial<Omit<IngredientRowValue, 'id'>>) => void;
    onRemove?: () => void;
    canRemove?: boolean;
}

export function Ingredient({
    value,
    onChange,
    onRemove,
    canRemove = false,
}: IngredientProps) {

    const categories: UnitCategory[] = ['volume', 'weight', 'count'];
    const [ingName, setIngName] = useState<string>("");
    const [ingAmt, setIngAmt] = useState<number | ''>('');
    const [ingUnit, setIngUnit] = useState<string>("");

    const handleAmtChange = (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;

        if (val === '') {
            setIngAmt('');
        }
        else {
            setIngAmt(Number(val));
        }
    };

    return (<div className="flex flex-col gap-3 items-evenly my-2">
        {/* Ingredient Name Input */}
        <input 
            type="text" 
            placeholder="Put name here..."
            className="border border-gray-600 rounded-lg p-1"
            value={value.name}
            onChange={(e) => onChange({ name: e.target.value })}
        ></input>

        {/* Ingredient Amount and Unit */}
        <div className="flex flex-row gap-1 items-evenly">

            {/* Ingredient Amount Input */}
            <input
                type="number"
                step=".01"
                min="0"
                className="text-center w-[15%] border border-gray-600 rounded-lg"
                value={ingAmt}
                onChange={(e) => onChange({ amount: e.target.value })}
            ></input>

            {/* Ingredient Unit Input */}
            <select
                value={ingUnit}
                onChange={(e) => onChange({ unit: e.target.value })}
                className="border border-gray-600 rounded-lg"
            >
                <option value="">Select unit...</option>
                {categories.map((cat) => (
                    <optgroup key={cat} label={CATEGORY_LABELS[cat]}>
                        {MEASUREMENT_UNITS.filter((u) => u.category === cat).map((unit) => (
                            <option key={unit.value} value={unit.value}>
                                {unit.label}
                            </option>
                        ))}
                    </optgroup>
                ))}
            </select>

            {canRemove && (
                <button
                    type="button"
                    onClick={onRemove}
                    className="border border-gray-600 bg-red-300 ml-auto rounded-lg px-2 py-1"
                    aria-label="Remove ingredient"
                >
                    <FontAwesomeIcon icon={faX} />
                </button>
            )}
        </div>
    </div>);
}