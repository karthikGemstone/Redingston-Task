import React, { useState } from 'react'
import Header from '../container/Header'
import Sidebar from '../components/SideBar'
import { Badge } from 'primereact/badge';
import FilterBar from '../components/filters/Backlog';
import TimelineFilter from '../components/popup/TimelineFilter';
import useFilterStore from '../stores/filterstore';

const Layout = ({ children }) => {



    const { showTimelineFilter, setShowTimelineFilter, showAppliedFilter, setShowAppliedFilter, appliedFilters, setAppliedFilters } = useFilterStore();



    return (
        <div className='h-screen flex items-start bg-gray-50 '>

            <Sidebar />


            <div className='w-full'>
                <Header />

                <div className='px-8 py-6'>
                    <FilterBar />

                    {children ? children :
                        <div className='mt-20 ms-10 text-3xl font-semibold'>

                            Welcome to Redingston Backlog Dashboard
                        </div>}
                </div>
            </div>




            <TimelineFilter
                visible={showTimelineFilter}
                mode="edit"
                onApply={(filters) => {
                    setAppliedFilters(filters);
                    setShowTimelineFilter(false);
                }}
                onClose={() => setShowTimelineFilter(false)}
            />

            {/* VIEW MODE */}
            <TimelineFilter
                visible={showAppliedFilter}
                mode="view"
                appliedFilters={appliedFilters}
                onApply={() => {
                    setShowAppliedFilter(false);
                    setShowTimelineFilter(true);
                }}
                onClose={() => setShowAppliedFilter(false)}
            />

        </div>
    )
}

export default Layout
