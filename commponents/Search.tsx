"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faX } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

export default function Search() {

    const [text, setText] = useState<string>("");

    return(
        <div className="fixed w-75 top-10 flex flex-row gap-1 rounded-3xl border p-2">
            <div className="rounded-full bg-[#228B22] p-1">
                <FontAwesomeIcon icon={faSearch} size="lg" color="white"/>
            </div>
            <input 
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)} placeholder="Search for recipes..."
                className="focus:outline-none focus: ring-0"
            ></input>
            {
                text && (
                    <button 
                        type="button"
                        onClick={() => setText("")}
                        className="rounded-full p-1 items-center justify-center bg-gray"
                    >
                        <FontAwesomeIcon icon={faX} color="gray" />
                    </button> 
                )
            }
        </div>
    );
};