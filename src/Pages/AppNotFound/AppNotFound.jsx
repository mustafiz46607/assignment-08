import React from 'react';
import appNotFound from "../../assets/App-Error.png"

const AppNotFound = () => {
    return (
        <div className=' m-4 '>
            <div className='items-center '>
                <img src={appNotFound} alt="" className='md:pl-86' />
            </div>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>OPPS!! APP NOT FOUND</h1>
            <p className='text-center text-[#627382] pb-4'>The App you are requesting is not found on our system.  please try another apps</p>
        </div>
    );
};

export default AppNotFound;