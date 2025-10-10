import React, { Suspense, useEffect, useState } from 'react';
import { useLoaderData, useSearchParams } from 'react-router';
import AllApps from '../AllApps/AllApps';
import AppNotFound from '../AppNotFound/AppNotFound';

const Apps = () => {
    const data = useLoaderData();
    const allAppsData = data;
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [searchTerm, setSearchTerm] = useState(query);
    const [filteredApps, setFilteredApps] = useState(allAppsData);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value) setSearchParams({ q: value });
        else setSearchParams({});
    };

    useEffect(() => {
        const filtered = allAppsData.filter((app) => app.title.toLowerCase().includes(query.toLowerCase()) || app.companyName.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredApps(filtered);
    }, [query, allAppsData]);

    return (
        <div className="bg-[#f5f5f599] min-h-screen">
            <h1 className="text-4xl text-[#001931] text-center font-bold p-4">
                Our All Applications
            </h1>
            <p className="text-center text-[#627382]">
                Explore All Apps on the Market developed by us. We code for Millions.
            </p>

            <div className="flex flex-col md:flex-row justify-between items-center p-4 gap-3">
                <p className="text-[#001931] font-medium">
                    ({filteredApps.length}) Apps Found
                </p>

                <label className="input flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white shadow-sm">
                    <svg
                        className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" value={searchTerm} onChange={handleSearch} placeholder="Search apps..." className="outline-none flex-1 text-[#001931]" />
                </label>
            </div>

            <Suspense fallback={<span>Loading...</span>}>
                <div className="md:grid grid-cols-4 gap-4 m-4 pb-6">
                    {
                        filteredApps.length > 0 ? (
                            filteredApps.map((app) => (<AllApps key={app.id} app={app}></AllApps>)))
                            : (<div className="col-span-4">
                                <AppNotFound></AppNotFound>
                            </div>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Apps;
