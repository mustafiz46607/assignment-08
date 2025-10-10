import React from 'react';
import appNotFound from "../../assets/App-Error.png"
import { Link } from 'react-router';

const AppNotFound = () => {
    return (
        <div className='  text-center'>
            <div className='items-center '>
                <img src={appNotFound} alt="" className='md:pl-92' />
            </div>
            <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>OPPS!! APP NOT FOUND</h1>
            <p className='text-center text-[#627382] pb-4'>The App you are requesting is not found on our system.  please try another apps</p>
           <Link to={'/'}> <button className='btn border-none px-6 text-white bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]'>Go Back!</button></Link>
        </div>
    );
};

export default AppNotFound;