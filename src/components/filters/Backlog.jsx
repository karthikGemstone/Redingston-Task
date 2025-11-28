import React, { useState } from "react";
import CustomDropdown from "./CustomDropdown";
import { EyeIcon, FilterIcon } from "lucide-react";
import useFilterStore from "../../stores/filterstore"
import useTabStore from "../../stores/tabstore";

export default function FilterBar() {
    const [openDropdown, setOpenDropdown] = useState(null);

    const { showTimelineFilter, setShowTimelineFilter, showAppliedFilter, setShowAppliedFilter, appliedFilters, setAppliedFilters } = useFilterStore();

    const [bu, setBu] = useState("All");
    const [brand, setBrand] = useState("All");
    const [vendor, setVendor] = useState("All");

    const { tabName } = useTabStore();

    return (
        <div className="flex items-center justify-between w-full  ">

            {/* Left Icon Box */}



            <div className="flex items-center">

                <div className="w-[54px] h-[54px] bg-[#A8DCC3] rounded-s-md flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 24 24" stroke="#fff" strokeWidth="1.8"
                        className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M3 4.5h18M6 10.5h12M10 16.5h4" />
                    </svg>
                </div>

                {/* SUMMARY VIEW → BU + Brand + Vendor */}
                {tabName === "Summary View" && (
                    <CustomDropdown
                        id="bu"
                        label="BU"
                        options={["All", "IBU", "NBU"]}
                        selected={bu}
                        setSelected={setBu}
                        isOpen={openDropdown === "bu"}
                        setOpenDropdown={setOpenDropdown}
                    />
                )}

                {/* SUMMARY, DETAILED, DRILLDOWN → Brand */}
                {(tabName === "Summary View" ||
                    tabName === "Detailed View" ||
                    tabName === "Drilldown Analysis") && (
                        <CustomDropdown
                            id="brand"
                            label="Brand"
                            options={["All", "Brand 1", "Brand 2"]}
                            selected={brand}
                            setSelected={setBrand}
                            isOpen={openDropdown === "brand"}
                            setOpenDropdown={setOpenDropdown}
                        />
                    )}

                {/* SUMMARY + DETAILED ONLY → Vendor  
   (NOT in Drilldown Analysis)
*/}
                {(tabName === "Summary View" ||
                    tabName === "Detailed View") && (
                        <CustomDropdown
                            id="vendor"
                            label="Vendor"
                            options={["All", "Vendor 1"]}
                            selected={vendor}
                            setSelected={setVendor}
                            isOpen={openDropdown === "vendor"}
                            setOpenDropdown={setOpenDropdown}
                        />
                    )}


            </div>



            <div className="flex items-center gap-2 ">
                <div onClick={() => setShowAppliedFilter(!showAppliedFilter)} className="flex items-center text-green-600 bg-[#EEF8F4]  border-green-100  rounded-md px-4 py-2  space-x-2 cursor-pointer  transition-colors">
                    <EyeIcon size={18} />

                    <span>Show Applied Filters</span>

                </div>
                <div onClick={() => setShowTimelineFilter(!showTimelineFilter)} className="flex items-center bg-white border text-green-600 border-green-500 rounded-md px-4 py-2  space-x-2 cursor-pointer  transition-colors">
                    <FilterIcon size={18} />

                    <span> Timeline Filters</span>

                </div>


            </div>


        </div>
    );
}
