import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredApp,removeFromStoredDb } from '../../Utility/addToDb';
import TopApps from '../TopApps/TopApps';
import TopApp from '../TopApp/TopApp';
import InstalledApp from '../InstalledApp/InstalledApp';
import App from '../../App';

const Installation = () => {
    const data = useLoaderData()
    const [installedApp, setInstalledApp] = useState([])
    const [sort, setSort] = useState("")

    const handleSort = (type) => {
        console.log(sort)
        setSort(type)
        if (type === "High-Low") {
            const sortBySize = [...installedApp].sort((a, b) => b.downloads - a.downloads)
            setInstalledApp(sortBySize)
        }
        if (type === "Low-High") {
            const sortBySize = [...installedApp].sort((a, b) => a.downloads - b.downloads
            )
            setInstalledApp(sortBySize)
            // console.log(sortByRatings)
        }
    }
    // console.log(data)
    useEffect(() => {
        const storedAppData = getStoredApp()
        const convertedStoredAppData = storedAppData.map(id => parseInt(id))
        const installedApp = data.filter(app => convertedStoredAppData.includes(app.id))
        setInstalledApp(installedApp)
    }, []);


    const handleUninstall = (id) => {
    const updatedApps = installedApp.filter(app => app.id !== id);
    setInstalledApp(updatedApps); 
    removeFromStoredDb(id); 
};

    return (
        <div className='p-6 bg-[#EDEDED]'>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>Your Installed Apps </h1>
            <p className='text-center text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            <div className='flex justify-between items-center'>
                <p className='text-[#001931]'>Installed App: {installedApp.length}</p>
                <div className="dropdown dropdown-center">
                    <div tabIndex={0} role="button" className="btn  border-none m-1">Sort By Downloads  ⬇️</div>
                    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a onClick={() => { handleSort("High-Low") }}>High-Low</a></li>
                        <li><a onClick={() => { handleSort("Low-High") }}>Low-High</a></li>
                    </ul>
                </div>
            </div>
            {
                installedApp.map(a => <InstalledApp key={a.id} singleApp={a} handleUninstall={handleUninstall}></InstalledApp>)
                
            }
        </div>
    );
};

export default Installation;