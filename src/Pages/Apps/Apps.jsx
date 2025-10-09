import React, { Suspense } from 'react';
import App from '../../App';
import { useLoaderData } from 'react-router';
import TopApps from '../TopApps/TopApps';
import AllApps from '../AllApps/AllApps';


const Apps = () => {
    const data = useLoaderData()
    const allAppsData = data
    // console.log(allAppsData)
    return (
        <div className='bg-[#f5f5f599]'>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>Our All Applications</h1>
            <p className='text-center text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='flex justify-between items-center p-4 '>
                <p>({data.length}) Apps Found</p>
            <label className="input">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                    </g>
                </svg>
                <input type="search" required placeholder="Search" />
            </label>
            </div>

            <Suspense fallback={<span>loading...</span>}>
                <div className=' md:grid grid-cols-4 gap-4 m-4 pb-6'>
                    {
                        allAppsData.map(app => <AllApps key={app.id} app={app}></AllApps>)

                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Apps;