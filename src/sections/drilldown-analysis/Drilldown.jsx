// src/sections/DrilldownAnalysis.jsx
import React, { useMemo, useState } from "react";
import { Button } from "primereact/button";
import { ArrowLeft, ArrowRight, ChevronRight, Minus, Plus } from "lucide-react";
import { IoFilterSharp } from "react-icons/io5";
import { RiArrowUpDownFill } from "react-icons/ri";


const initialDimensions = {
    level1: "BU",
    level2: "Brand",
    level3: "Cluster",
};

// ------------ TABLE DATA --------------------
const ROWS = [
    { id: 1, name: "IBU", value: "$2.16 M" },
    { id: 2, name: "NBU", value: "$2.5 M" },
    { id: 3, name: "CAABU", value: "$3.5 M" },
    { id: 4, name: "ESBU", value: "$2.5 M" },
    { id: 5, name: "ORACLE", value: "$3.5 M" },
];

// ------------ DRILLDOWN NODES -----------------
const STATIC_NODES = {
    backlog: { id: "backlog", label: "Backlog", valueLabel: "$5.67M", level: 0 },
    caabu: { id: "caabu", label: "CAABU", valueLabel: "$47.1M", level: 1 },
    esbu: { id: "esbu", label: "ESBU", valueLabel: "$44.3M", level: 1 },
    oracle: { id: "oracle", label: "ORACLE", valueLabel: "$2.08M", level: 1 },

    brand1: { id: "brand1", label: "Brand 1", valueLabel: "$1M", level: 2 },
    brand2: { id: "brand2", label: "Brand 2", valueLabel: "$1.6M", level: 2 },

    dell: { id: "dell", label: "Dell", valueLabel: "$2.0M", level: 3 },
    asus: { id: "asus", label: "Asus", valueLabel: "$1.5M", level: 3 },
    lenovo: { id: "lenovo", label: "Lenovo", valueLabel: "$1.6M", level: 3 },

    egypt: { id: "egypt", label: "Egypt", valueLabel: "$29M", level: 4 },
    kenya: { id: "kenya", label: "Kenya", valueLabel: "$24.2M", level: 4 },
    qatar: { id: "qatar", label: "Qatar", valueLabel: "$47.1M", level: 4 },
    rome: { id: "rome", label: "Rome", valueLabel: "$25M", level: 4 },
    saudi: { id: "saudi", label: "Saudi", valueLabel: "$44.3M", level: 4 }
};

// ------------ LINKS -----------------
const STATIC_LINKS = [
    { from: "backlog", to: "caabu", color: "green" },
    { from: "backlog", to: "esbu", color: "green" },
    { from: "backlog", to: "oracle", color: "green" },

    { from: "caabu", to: "brand1", color: "green" },
    { from: "caabu", to: "brand2", color: "pink" },

    { from: "brand1", to: "dell", color: "green" },
    { from: "brand2", to: "asus", color: "green" },
    { from: "brand2", to: "lenovo", color: "pink" },

    { from: "dell", to: "egypt", color: "green" },
    { from: "dell", to: "kenya", color: "green" },
    { from: "dell", to: "qatar", color: "green" },
    { from: "dell", to: "rome", color: "green" },
    { from: "dell", to: "saudi", color: "pink" },
];

// ------------ POSITIONS -----------------
const POS = {
    backlog: { x: 140, y: 260 },

    caabu: { x: 360, y: 180 },
    esbu: { x: 360, y: 260 },
    oracle: { x: 360, y: 340 },

    brand1: { x: 580, y: 210 },
    brand2: { x: 580, y: 310 },

    dell: { x: 800, y: 260 },
    asus: { x: 800, y: 330 },
    lenovo: { x: 800, y: 410 },

    egypt: { x: 1040, y: 120 },
    kenya: { x: 1040, y: 190 },
    qatar: { x: 1040, y: 260 },
    rome: { x: 1040, y: 370 },
    saudi: { x: 1040, y: 450 },

};

const NODE_WIDTH = 120;
const NODE_HEIGHT = 60;
const NODE_RX = 5;

const GREEN = "#0a8a43";
const LIGHT_GREEN = "#57c28b";
const PINK = "#ff9e9e";

/* ------------------------------------------------------------------
                        MAIN COMPONENT
-------------------------------------------------------------------*/

const DrilldownAnalysis = () => {
    const [dims, setDims] = useState(initialDimensions);
    const [viewMode, setViewMode] = useState("drill");
    const [activeId, setActiveId] = useState(null);
    const [expanded, setExpanded] = useState({});

    // Toggle expand for table rows
    const toggleExpand = (id) => {
        setExpanded(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    // ---------------- DRILLDOWN LOGIC -----------------

    const { visibleNodes, visibleLinks } = useMemo(() => {
        const childrenMap = {};
        STATIC_LINKS.forEach((l) => {
            childrenMap[l.from] = childrenMap[l.from] || [];
            childrenMap[l.from].push(l.to);
        });

        const nodesToShow = new Set();
        const linksToShow = [];

        const visit = (id) => {
            if (!id || nodesToShow.has(id)) return;
            nodesToShow.add(id);
            const kids = childrenMap[id] || [];
            kids.forEach((ch) => {
                const link = STATIC_LINKS.find((L) => L.from === id && L.to === ch);
                if (link) linksToShow.push(link);
                visit(ch);
            });
        };

        activeId ? visit(activeId) : visit("backlog");

        return {
            visibleNodes: Array.from(nodesToShow).map((id) => STATIC_NODES[id]),
            visibleLinks: linksToShow
        };
    }, [activeId]);

    const onNodeClick = (id) => setActiveId((prev) => (prev === id ? null : id));

    const pathBetween = (fromId, toId, color) => {
        const a = POS[fromId];
        const b = POS[toId];
        if (!a || !b) return null;

        const cx1 = a.x + (b.x - a.x) * 0.35;
        const cy1 = a.y;
        const cx2 = a.x + (b.x - a.x) * 0.65;
        const cy2 = b.y;

        return {
            d: `M ${a.x + NODE_WIDTH / 2} ${a.y}
                C ${cx1} ${cy1}
                  ${cx2} ${cy2}
                  ${b.x - NODE_WIDTH / 2} ${b.y}`,
            stroke: color === "pink" ? PINK : LIGHT_GREEN,
        };
    };

    return (
        <div className="">
            {/* MAIN PANEL */}
            <div className="bg-white rounded shadow h-[700px] p-0 overflow-hidden flex">

                {/* LEFT FILTERS */}
                <div className="w-84 bg-[#F2F2F2] p-6 ">
                    <h3 className="text-lg font-semibold mb-4">Choose Dimensions</h3>

                    {/* Level 1 */}
                    <p className="text-sm mb-1">Level 1</p>
                    <select
                        value={dims.level1}
                        onChange={(e) => setDims({ ...dims, level1: e.target.value })}
                        className="w-full border bg-white border-gray-500 rounded-md px-3 py-2 text-sm mb-4"
                    >
                        <option>BU</option>
                        <option>Brand</option>
                        <option>Cluster</option>
                    </select>

                    {/* Level 2 */}
                    <p className="text-sm mb-1">Level 2</p>
                    <select
                        value={dims.level2}
                        onChange={(e) => setDims({ ...dims, level2: e.target.value })}
                        className="w-full border  bg-white border-gray-500 rounded-md px-3 py-2 text-sm mb-4"
                    >
                        <option>Brand</option>
                        <option>CAABU</option>
                        <option>NBU</option>
                    </select>

                    {/* Level 3 */}
                    <p className="text-sm mb-1">Level 3</p>
                    <select
                        value={dims.level3}
                        onChange={(e) => setDims({ ...dims, level3: e.target.value })}
                        className="w-full border bg-white border-gray-500 rounded-md px-3 py-2 text-sm"
                    >
                        <option>Cluster</option>
                        <option>SubCluster</option>
                    </select>
                </div>

                {/* RIGHT PANEL */}
                <div className="flex-1 p-6 relative">

                    {/* Table / Drill Toggle */}
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">
                            {viewMode === "table" ? "Table" : "Drilldown View"}
                        </h3>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setViewMode("table")}
                                className={`px-4 py-2 font-semibold rounded-md cursor-pointer border text-sm ${viewMode === "table"
                                    ? "bg-green-600 border-green-600 text-white"
                                    : "bg-white border-green-600 text-green-600"
                                    }`}
                            >
                                Table
                            </button>

                            <button
                                onClick={() => setViewMode("drill")}
                                className={`px-4 py-2 font-semibold rounded-md cursor-pointer border  text-sm ${viewMode === "drill"
                                    ? "bg-green-600 border-green-600 text-white"
                                    : "bg-white border-green-600 text-green-600"
                                    }`}
                            >
                                Drilldown View
                            </button>
                        </div>
                    </div>

                    {/* RENDER VIEWS */}
                    {viewMode === "table" ? (
                        <div className="h-[60vh] rounded flex shadow p-2 flex-col justify-between ">
                            <div>
                                <div className="flex items-center justify-between w-full">
                                    <span className="font-semibold my-2">Backlog / Inventory / Backlog & Inventory / Booking</span>

                                    <div className="flex text-green-600 mr-4 cursor-pointer items-center gap-2">
                                        <i className="pi pi-download text-3xl "></i>
                                        <span>Export</span>
                                    </div>

                                </div>

                                {/* TABLE ROWS */}
                                {ROWS.map((row, index) => (
                                    <div
                                        key={row.id}
                                        className={`px-6 mt-2 py-3 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                            } hover:bg-gray-100 transition`}
                                    >
                                        <div className="grid grid-cols-3 gap-4 text-sm">
                                            {/* NAME */}
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => toggleExpand(row.id)}
                                                    className="w-6 h-6 flex text-gray-500 items-center justify-center"
                                                >
                                                    {expanded[row.id] ? <Minus size={18} /> : <Plus size={18} />}
                                                </button>
                                                {row.name}
                                            </div>

                                            {/* VALUE */}
                                            <div className="text-center">
                                                {row.value}
                                            </div>


                                        </div>

                                        {/* EXPANDED CONTENT */}
                                        {expanded[row.id] && (
                                            <div className="mt-3 pl-9 text-xs text-gray-600">
                                                Additional details for {row.name} would go here...
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>


                            {/* PAGINATION */}
                            <div className="flex opacity-30 justify-between items-center gap-8 p-6 text-sm">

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
                    ) : (
                        <div className="w-full h-[520px] relative">
                            <svg width="100%" height="520">
                                {STATIC_LINKS.map((lnk, idx) => {
                                    const p = pathBetween(lnk.from, lnk.to, lnk.color);
                                    if (!p) return null;

                                    const visible =
                                        !activeId ||
                                        visibleLinks.some((x) => x.from === lnk.from && x.to === lnk.to);

                                    return (
                                        <path
                                            key={idx}
                                            d={p.d}
                                            stroke={p.stroke}
                                            strokeWidth={14}
                                            fill="none"
                                            opacity={visible ? 0.9 : 0.05}
                                            strokeLinecap="round"
                                        />
                                    );
                                })}

                                {visibleNodes.map((node) => {
                                    const pos = POS[node.id];
                                    if (!pos) return null;

                                    return (
                                        <g
                                            key={node.id}
                                            transform={`translate(${pos.x - NODE_WIDTH / 2}, ${pos.y - NODE_HEIGHT / 2})`}
                                            cursor="pointer"
                                            onClick={() => onNodeClick(node.id)}
                                        >
                                            <rect
                                                width={NODE_WIDTH}
                                                height={NODE_HEIGHT}
                                                rx={NODE_RX}
                                                fill={GREEN}
                                                opacity={0.95}
                                            />
                                            <text
                                                x={NODE_WIDTH / 2}
                                                y={NODE_HEIGHT / 2 - 6}
                                                textAnchor="middle"
                                                fontSize="16"
                                                fill="#fff"
                                                fontWeight={700}
                                            >
                                                {node.label}
                                            </text>
                                            <text
                                                x={NODE_WIDTH / 2}
                                                y={NODE_HEIGHT / 2 + 14}
                                                textAnchor="middle"
                                                fontSize="12"
                                                fill="#fff"
                                            >
                                                {node.valueLabel}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            {/* BOTTOM FILTER INFO */}
                            <div className="absolute left-6 bottom-0 bg-[#F2F2F2] rounded-md px-3 py-2  text-xs">
                                <div className="font-medium text-gray-400">Applied Dimensions</div>
                                <div className="flex gap-2">
                                    <div className="bg-gray-100 flex items-center gap-2 px-2 py-1 rounded">
                                        <div>

                                            <p>Level 1</p>
                                            <p className="text-xs text-gray-500">{dims.level1}</p>
                                        </div>
                                        <ChevronRight size={18} />
                                    </div>
                                    <div className="bg-gray-100 flex items-center gap-2 px-2 py-1 rounded">
                                        <div>

                                            <p>Level 2</p>
                                            <p className="text-xs text-gray-500">{dims.level2}</p>
                                        </div>
                                        <ChevronRight size={18} />
                                    </div>
                                    <div className="bg-gray-100 flex items-center gap-2 px-2 py-1 rounded">
                                        <div>

                                            <p>Level 3</p>
                                            <p className="text-xs text-gray-500">{dims.level3}</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DrilldownAnalysis;