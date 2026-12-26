"use client";
import { MEASUREMENT_UNITS, UnitCategory } from "@/app/constants/units";
import { ChangeEvent, useState } from "react";

const CATEGORY_LABELS: Record<UnitCategory, string> = {
    volume: 'Volume',
    weight: 'Weight',
    count: 'Count',
};

interface UnitSelectProps {
    value: string;
    onChange: (value: string) => void;
}

export default function Ingredient() {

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
            className="border border-gray-600 rounded-lg"
            value={ingName}
            onChange={(e) =>setIngName(e.target.value)}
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
                onChange={(e) => handleAmtChange(e)}
            ></input>

            {/* Ingredient Unit Input */}
            <select
                value={ingUnit}
                onChange={(e) => setIngUnit(e.target.value)}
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
        </div>
    </div>);
}