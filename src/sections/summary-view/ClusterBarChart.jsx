import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { ExternalLink, Download, MoreVertical } from 'lucide-react';

// Custom Dropdown Component
function CustomDropdown({ label, options, selected, setSelected, isOpen, setOpenDropdown, id }) {
    return (
        <div className="relative inline-block">
            <div className="bg-white border border-gray-300 rounded px-3 py-1">
                <label className="text-xs text-gray-500 block">{label}</label>
                <div
                    className="flex items-center justify-between gap-2 cursor-pointer min-w-[60px]"
                    onClick={() => setOpenDropdown(isOpen ? null : id)}
                >
                    <span className="text-sm">{selected}</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="gray"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {isOpen && (
                <div className="absolute left-0 mt-1 bg-white rounded shadow-lg py-1 z-20 min-w-full border border-gray-200">
                    {options.map((option, index) => (
                        <div
                            key={index}
                            onClick={() => {
                                setSelected(option);
                                setOpenDropdown(null);
                            }}
                            className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 flex justify-between items-center ${selected === option ? "bg-green-50" : ""
                                }`}
                        >
                            {option}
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

const ClusterBarChart = () => {
    const [viewBy, setViewBy] = useState('Top');
    const [values, setValues] = useState('1');
    const [openDropdown, setOpenDropdown] = useState(null);

    const viewOptions = ['Top', 'Bottom'];
    const valueOptions = ['1', '5', '10', '20'];

    const option = {
        grid: {
            left: '10%',
            right: '5%',
            top: '8%',
            bottom: '12%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            max: 1200000,
            axisLabel: {
                formatter: function (value) {
                    return value / 1000;
                },
                fontSize: 11,
                color: '#666'
            },
            splitLine: {
                lineStyle: {
                    color: '#f3f4f6',
                    type: 'solid'
                }
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        },
        yAxis: {
            type: 'category',
            data: ['Egypt', 'Kenya', 'Qatar', 'Rome', 'Saudi'],
            axisLabel: {
                fontSize: 11,
                color: '#666'
            },
            axisLine: {
                lineStyle: {
                    color: '#e5e7eb'
                }
            },
            axisTick: {
                show: false
            }
        },
        series: [
            {
                type: 'bar',
                data: [
                    {
                        value: 800000,
                        itemStyle: { color: '#4caf50' },
                        label: {
                            show: false,
                            position: 'right',
                            formatter: function (params) {
                                return (params.value / 1000).toFixed(0) + 'K';
                            },
                            color: '#fff',
                            backgroundColor: '#1f2937',
                            padding: [8, 8],
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 500
                        },
                        emphasis: {
                            label: {
                                show: true
                            },
                            itemStyle: {
                                color: '#45a049'
                            }
                        }
                    },
                    {
                        value: 400000,
                        itemStyle: { color: '#4caf50' },
                        label: {
                            show: false,
                            position: 'right',
                            formatter: function (params) {
                                return (params.value / 1000).toFixed(0) + 'K';
                            },
                            color: '#fff',
                            backgroundColor: '#1f2937',
                            padding: [4, 8],
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 500
                        },
                        emphasis: {
                            label: {
                                show: true
                            },
                            itemStyle: {
                                color: '#45a049'
                            }
                        }
                    },
                    {
                        value: 1100000,
                        itemStyle: { color: '#4caf50' },
                        label: {
                            show: false,
                            position: 'right',
                            formatter: function (params) {
                                return (params.value / 1000).toFixed(0) + 'K';
                            },
                            color: '#fff',
                            backgroundColor: '#1f2937',
                            padding: [4, 8],
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 500
                        },
                        emphasis: {
                            label: {
                                show: true
                            },
                            itemStyle: {
                                color: '#45a049'
                            }
                        }
                    },
                    {
                        value: 650000,
                        itemStyle: { color: '#4caf50' },
                        label: {
                            show: false,
                            position: 'right',
                            formatter: function (params) {
                                return (params.value / 1000).toFixed(0) + 'K';
                            },
                            color: '#fff',
                            backgroundColor: '#1f2937',
                            padding: [4, 8],
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 500
                        },
                        emphasis: {
                            label: {
                                show: true
                            },
                            itemStyle: {
                                color: '#45a049'
                            }
                        }
                    },
                    {
                        value: 1050000,
                        itemStyle: { color: '#4caf50' },
                        label: {
                            show: false,
                            position: 'right',
                            formatter: function (params) {
                                return (params.value / 1000).toFixed(0) + 'K';
                            },
                            color: '#fff',
                            backgroundColor: '#1f2937',
                            padding: [4, 8],
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 500
                        },
                        emphasis: {
                            label: {
                                show: true
                            },
                            itemStyle: {
                                color: '#45a049'
                            }
                        }
                    }
                ],
                barWidth: '65%',
                itemStyle: {
                    borderRadius: [0, 4, 4, 0]
                }
            }
        ],
        tooltip: {
            show: false
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                {/* Header */}
                <div className="p-4 border-gray-200">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900">By Cluster</h3>
                        <div className="flex gap-1">
                            <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                                <ExternalLink size={16} className="text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                                <Download size={16} className="text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                                <MoreVertical size={16} className="text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Dropdowns */}
                <div className="p-4 flex gap-2  justify-end items-center">
                    <span className='text-[14px]'>View By</span>
                    <CustomDropdown
                        // label="View By"
                        options={viewOptions}
                        selected={viewBy}
                        setSelected={setViewBy}
                        isOpen={openDropdown === 'viewBy'}
                        setOpenDropdown={setOpenDropdown}
                        id="viewBy"
                    />
                    <span className='text-[14px]'>Values</span>
                    <CustomDropdown
                        // label="Values"
                        options={valueOptions}
                        selected={values}
                        setSelected={setValues}
                        isOpen={openDropdown === 'values'}
                        setOpenDropdown={setOpenDropdown}
                        id="values"
                    />
                </div>

                {/* Chart */}
                <div className="px-4 pb-4">
                    <ReactECharts
                        option={option}
                        style={{ height: '319px', width: '100%' }}
                        opts={{ renderer: 'svg' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ClusterBarChart;