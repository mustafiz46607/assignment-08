import React, { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useLocation } from 'react-router';
import Footer from '../../components/Footer/Footer';
import Loader from '../Loader/Loader';

const Root = () => {
    const location = useLocation();
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        setLoading(true);
        const timeout = setTimeout(() => setLoading(false), 300); 
        return () => clearTimeout(timeout);
    }, [location]);

    return (
        <div className='max-w-[1240px] mx-auto'>
            {loading && <Loader />}
            <Navbar></Navbar>
            <Outlet>
                <div className={`${loading ? "opacity-0" : "opacity-100"} transition-opacity duration-500`}></div>
            </Outlet>
            <Footer></Footer>
            <ToastContainer />
        </div>
    );
};

export default Root;