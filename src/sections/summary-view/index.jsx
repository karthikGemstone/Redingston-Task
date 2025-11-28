import React from 'react'
import Currency from "../../assets/currency.png"
import Currency2 from "../../assets/currency2.png"
import MetricCard from './MetricCard'
import BUPieChart from './BUPieChart'
import ClusterBarChart from './ClusterBarChart'
import VendorChart from './VendorChart'
import Trend52Weeks from './Trend52Weeks'
import KeyInsights from './KeyInsights'

const index = () => {

    const metricsData = [
        {
            title: "Backlog",
            value: "$166,845,565",
            change: "+2.5%",
            image: Currency,
            icon: <i className="pi pi-chart-line text-3xl text-green-500"></i>,
            active: true
        },
        {
            title: "Inventory",
            value: "$87,702,961",
            change: "+2.5%",
            image: Currency,
            icon: <i className="pi pi-chart-line text-3xl text-blue-500"></i>,
            active: false
        },
        {
            title: "Backlog & Inventory",
            value: "$254,548,526",
            image: Currency,
            change: "+2.5%",
            icon: <i className="pi pi-chart-line text-3xl text-blue-500"></i>,
            active: false
        },
        {
            title: "Booking",
            value: "$36,886,188",
            change: "+2.5%",
            image: Currency,
            icon: <i className="pi pi-chart-line text-3xl text-blue-500"></i>,
            active: false
        },
        {
            title: "Quarter to Go",
            value: "$404,543,506",
            change: "+2.5%",
            image: Currency,
            icon: <i className="pi pi-chart-line text-3xl text-blue-500"></i>,
            active: false
        },
        {
            title: "Year to Go",
            value: "$46,896,128",
            change: "+2.5%",
            image: Currency,
            icon: <i className="pi pi-chart-line text-3xl text-blue-500"></i>,
            active: false
        }
    ];



    return (
        <div className="py-4 flex flex-col gap-4">

            <div className="grid grid-cols-6 gap-4">
                {metricsData.map((item, index) => (
                    <MetricCard
                        key={index}
                        title={item.title}
                        image={!item.active ? Currency2 : item.image}
                        value={item.value}
                        change={item.change}
                        icon={item.icon}
                        active={item.active}
                    />
                ))}
            </div>

            {/* Scrollable but scrollbar hidden */}
            <div className="max-h-[540px] overflow-y-auto pr-2 pb-2 no-scrollbar">

                <div className="grid grid-cols-3 gap-4 mb-4">
                    <VendorChart />
                    <BUPieChart />
                    <ClusterBarChart />
                </div>

                <div>
                    <Trend52Weeks />
                </div>
                <div>
                    <KeyInsights />
                </div>

            </div>

        </div>


    )
}

export default index
