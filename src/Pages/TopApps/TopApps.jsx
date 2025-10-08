import React, { Suspense, useState } from 'react';
import TopApp from '../TopApp/TopApp';
import { Link } from 'react-router';
import Apps from '../Apps/Apps';

const TopApps = ({ data ,appPromise}) => {
    const [topapps, setTopApps] = useState([])
    fetch("/all_apps_data.json").then(res=>res.json()).then(data=>console.log(data))
    console.log(data)
    return (
        <div className='bg-[#f5f5f599]'>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>Tranding Apps</h1>
            <p className='text-center text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            <Suspense fallback={<span>loading...</span>}>
                <div>
                    <div className=' md:grid grid-cols-4 gap-4 m-4 pb-6 '>
                        {
                            data.map((singleApp) => <TopApp key={singleApp.id} singleApp={singleApp}></TopApp>)
                        }
                    </div>
                    <Link to={`/Apps`}> <div className='text-center pb-8 '>
                      <button className='btn px-10 bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] text-white'>Show All</button> 
                    </div> </Link>
                </div>
                <Apps appPromise={appPromise}></Apps>
            </Suspense>

        </div>
    );
};

export default TopApps;