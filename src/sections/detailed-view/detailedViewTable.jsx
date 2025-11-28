import React, { useState } from "react";
import { Button } from "primereact/button";
import { RiArrowUpDownFill } from "react-icons/ri";
import { IoFilterSharp } from "react-icons/io5";
import { ArrowLeft, ArrowRight, Minus, Plus } from "lucide-react";

const ROWS = [
    { id: 1, cluster: "IBU", weeks: [3981259, 2150444, 3366334, 2659093, 3981259, 2150444, 3366334, 3366334] },
    { id: 2, cluster: "NBU", weeks: [5203486, 2520171, 2150202, 2306202, 5203486, 2520171, 2150202, 2150202] },
    { id: 3, cluster: "CAABU", weeks: [11322440, 2414909, 5040134, 4511966, 11322440, 2414909, 5040134, 5040134] },
    { id: 4, cluster: "ESBU", weeks: [15563167, 1528595, 1683160, 5078460, 15563167, 1528595, 1683160, 1683160] },
    { id: 5, cluster: "ORACLE", weeks: [815834, 13244, 80922, 188522, 815834, 13244, 80922, 80922] },
];

const num = (n) => n.toLocaleString("en-US");

const DetailedView = () => {
    const [expanded, setExpanded] = useState({});

    const toggleExpand = (id) =>
        setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

    const totalWeeks = Array(8).fill(0);
    ROWS.forEach((r) => r.weeks.forEach((w, i) => (totalWeeks[i] += w)));
    const totalAll = totalWeeks.reduce((a, b) => a + b, 0);

    return (
        <div className="shadow rounded bg-white flex flex-col justify-between h-[700px]">

            <div>
                {/* HEADER SECTION */}
                <div className="flex justify-between items-center px-4 py-3 border-b border-gray-50">
                    <h2 className="text-lg font-medium">Detailed View</h2>

                    <div className="flex gap-2 ">
                        <div className="flex cursor-pointer text-green-600 mr-4 items-center gap-2">
                            <i className="pi pi-download text-3xl "></i>
                            <span>Export</span>
                        </div>

                        <div className="cursor-pointer  h-fit py-1 px-4 rounded-md border text-gray-600 border-gray-400">
                            <span>Brand</span>
                        </div>
                        <div className="cursor-pointer  h-fit py-1 px-5  rounded-md bg-green-700 text-white border border-green-700">
                            <span>BU</span>
                        </div>
                        <div className="cursor-pointer h-fit  py-1 px-4 rounded-md border text-gray-600 border-gray-400">
                            <span>Cluster</span>
                        </div>

                    </div>
                </div>

                {/* TABLE HEADER */}
                <div className="px-6 py-3 text-xs text-gray-600  bg-white">
                    <div className="grid grid-cols-11 gap-4 font-medium">
                        <div className="col-span-2 flex items-center gap-2">
                            BU <IoFilterSharp />
                        </div>

                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="col-span-1 flex items-center gap-1 justify-center">
                                Week {i + 1} <RiArrowUpDownFill />
                            </div>
                        ))}

                        <div className="col-span-1 flex items-center justify-end gap-1">
                            Total <RiArrowUpDownFill />
                        </div>
                    </div>
                </div>

                {/* TABLE ROWS */}
                {ROWS.map((row, index) => {
                    const total = row.weeks.reduce((a, b) => a + b, 0);

                    return (
                        <div
                            key={row.id}
                            className={`px-6 py-3 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                } hover:bg-gray-100 transition`}
                        >
                            <div className="grid grid-cols-11 gap-4 text-sm">

                                {/* EXPAND + NAME */}
                                <div className="col-span-2 flex items-center gap-3">
                                    <button
                                        onClick={() => toggleExpand(row.id)}
                                        className="w-6 h-6 flex text-gray-500 items-center justify-center"
                                    >
                                        {expanded[row.id] ? <Minus size={18} /> : <Plus size={18} />}
                                    </button>
                                    {row.cluster}
                                </div>

                                {/* WEEKS */}
                                {row.weeks.map((w, i) => (
                                    <div key={i} className="col-span-1 text-center">
                                        {num(w)}
                                    </div>
                                ))}

                                {/* TOTAL */}
                                <div className="col-span-1 text-right font-semibold">{num(total)}</div>
                            </div>
                        </div>
                    );
                })}

                {/* TOTAL ROW */}
                <div className="px-6 py-4 bg-gray-100 font-semibold text-sm ">
                    <div className="grid grid-cols-11 gap-4">
                        <div className="col-span-2">Over all</div>

                        {totalWeeks.map((v, i) => (
                            <div key={i} className="col-span-1 text-center">
                                {num(v)}
                            </div>
                        ))}

                        <div className="col-span-1 text-right">{num(totalAll)}</div>
                    </div>
                </div>
            </div>

            {/* PAGINATION */}
            <div  className="flex opacity-30 justify-between items-center gap-8 p-6 text-sm">

                {/* Previous btn */}
                <button className="flex rounded-md border p-2 items-center gap-1 text-gray-400 cursor-not-allowed">
                    <ArrowLeft /> <span>Previous</span>
                </button>

                {/* Numbers */}
                <div className="flex items-center gap-2">
                    {[1, 2, 3, "...", 8, 9, 10].map((n) => (
                        <button
                            key={n}
                            className={`w-7 h-7 flex items-center justify-center rounded text-sm ${n === 1
                                ? "bg-green-100 text-green-800 font-semibold"
                                : "hover:bg-gray-200 text-gray-700"
                                }`}
                        >
                            {n}
                        </button>
                    ))}
                </div>

                {/* Next btn */}
                <button className="flex rounded-md border py-2 px-4 items-center gap-1 text-gray-400 cursor-not-allowed">
                    <ArrowRight /> <span>Next</span>
                </button>
            </div>
        </div>
    );
};

export default DetailedView;
