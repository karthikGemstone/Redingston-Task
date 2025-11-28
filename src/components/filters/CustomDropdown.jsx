import React from "react";

export default function CustomDropdown({
    label,
    options,
    selected,
    setSelected,
    isOpen,
    setOpenDropdown,
    id
}) {
    return (
        <div className="relative rounded border px-2 bg-white border-gray-300 w-40">

            {/* Label */}
            <label className="text-xs text-gray-500">{label}</label>

            {/* Selected Box */}
            <div
                className=" border-gray-300 py-1 text-sm flex justify-between items-center cursor-pointer"
                onClick={() =>
                    setOpenDropdown(isOpen ? null : id) // toggle only this one
                }
            >
                <span>{selected}</span>

                {/* Arrow */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="gray"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </div>

            {/* Dropdown List */}
            {isOpen && (
                <div className="absolute left-0 right-0 mt-1 bg-white rounded-xl shadow-lg py-2 z-20">

                    {options.map((option, index) => (
                        <div
                            key={index}
                            onClick={() => {
                                setSelected(option);
                                setOpenDropdown(null); // close after selecting
                            }}
                            className={`px-4 py-2 text-sm cursor-pointer 
                                hover:bg-gray-100 
                                flex justify-between items-center
                                ${selected === option ? "bg-green-50" : ""}`}
                        >
                            {option}

                            {/* Tick */}
                            {selected === option && (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 text-green-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={3}
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
