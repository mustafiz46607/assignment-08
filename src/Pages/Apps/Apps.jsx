import React, { Suspense } from 'react';

const Apps = () => {
    return (
        <div>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>Our All Applications</h1>
            <p className='text-center text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <Suspense fallback={<span>loading...</span>}>
                
            </Suspense>
        </div>
    );
};

export default Apps;