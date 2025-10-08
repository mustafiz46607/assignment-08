import React, { Suspense } from 'react';
import App from '../../App';

const Apps = () => {
    const appPromise = fetch('/all_apps_data.json')
    .then(res=>res.json())
    // .then(data=>console.log(data))
    // console.log()
    return (
        <div>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>Our All Applications</h1>
            <p className='text-center text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <Suspense fallback={<span>loading...</span>}>
               <App appPromise={appPromise}></App>
            </Suspense>
        </div>
    );
};

export default Apps;