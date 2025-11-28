import React from 'react';
import ReactECharts from 'echarts-for-react';
import { ExternalLink, Download, MoreVertical } from 'lucide-react';

const BUPieChart = () => {
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}'
        },
        legend: {
            show: true,
            bottom: '5%',
            left: 'center',
            itemWidth: 10,
            itemHeight: 10,
            icon: 'circle',
            textStyle: {
                fontSize: 11,
                color: '#666'
            },
            data: ['IBU', 'NBU', 'CABU', 'ESBU', 'ORACLE']
        },
        series: [
            {
                type: 'pie',
                radius: ['0%', '70%'],
                center: ['50%', '45%'],
                avoidLabelOverlap: true,
                label: {
                    show: true,
                    position: 'outside',
                    formatter: function (params) {
                        const value = params.value.toLocaleString('en-IN');
                        return `{value|${value}}\n{name|${params.name}}`;
                    },
                    rich: {
                        value: {
                            fontSize: 12,
                            fontWeight: 600,
                            color: '#333',
                            lineHeight: 18
                        },
                        name: {
                            fontSize: 10,
                            color: '#999',
                            lineHeight: 16
                        }
                    }
                },
                labelLine: {
                    show: true,
                    length: 10,
                    length2: 20,
                    lineStyle: {
                        color: '#000',
                        width: 1
                    }
                },
                itemStyle: {
                    borderWidth: 0
                },
                emphasis: {
                    scale: true,
                    scaleSize: 10,
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.3)'
                    }
                },
                data: [
                    {
                        value: 1200000,
                        name: 'IBU',
                        itemStyle: { color: '#2d5f2e' }
                    },
                    {
                        value: 240000,
                        name: 'NBU',
                        itemStyle: { color: '#c9b037' }
                    },
                    {
                        value: 200000,
                        name: 'CABU',
                        itemStyle: { color: '#9e9e9e' }
                    },
                    {
                        value: 170000,
                        name: 'ESBU',
                        itemStyle: { color: '#7cb87f' }
                    },
                    {
                        value: 130000,
                        name: 'ORACLE',
                        itemStyle: { color: '#4a8f4d' }
                    }
                ]
            }
        ]
    };

    return (
        <div className="w-full  mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                {/* Header */}
                <div className="p-4 border-gray-200">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900">By BU</h3>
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

                {/* Chart */}
                <div className="p-4">
                    <ReactECharts
                        option={option}
                        style={{ height: '365px', width: '100%' }}
                        opts={{ renderer: 'svg' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default BUPieChart;