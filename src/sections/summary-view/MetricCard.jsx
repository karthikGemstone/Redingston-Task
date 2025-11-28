import { ArrowUp, CircleAlert } from "lucide-react";
import React from "react";

const MetricCard = ({
    title,
    value,
    change,
    image,
    icon,
    active = false
}) => {

    return (
        <div
            className={` rounded-md p-5 cursor-pointer  transition-all
            ${active
                    ? "bg-linear-to-br from-[#002B11] to-green-700 text-white"
                    : "bg-white text-gray-900 border border-gray-200"
                }`}
        >
            {/* Title */}
            <h2 className={`text-lg font-semibold mb-3 ${active ? "text-white" : "text-gray-800"}`}>
                {title}
            </h2>

            <div className="flex items-center gap-4">

                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center">
                    {image ? <img src={image} alt={title} className="w-10 h-10" /> : icon}
                </div>

                {/* Value + % */}
                <div className="flex items-center justify-between gap-2">
                    <div className={` font-semibold ${active ? "text-white" : "text-gray-900"}`}>
                        {value}
                    </div>

                    <div className="flex items-center gap-1 mt-1">
                        <div className="rounded-full p-0.5 bg-green-50">
                            <ArrowUp size={14} color="green" />
                        </div>
                        <span className={`text-sm ${active ? "text-green-100" : "text-green-600"}`}>
                            {change}
                        </span>
                    </div>
                </div>
            </div>

            {/* Footer Label */}
            <div className="mt-4 flex items-center gap-2 text-[11px]">
                <CircleAlert size={12} />
                <span className={`${active ? "text-green-100" : "text-gray-500"}`}>
                    Change from previous period in numbers
                </span>
            </div>
        </div>
    );
};

export default MetricCard;
