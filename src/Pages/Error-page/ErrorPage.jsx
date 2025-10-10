import React from 'react';
import errorImage from '../../assets/error-404.png'
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';
import { Link } from 'react-router';
const ErrorPage = () => {
    return (
        <div className='max-w-[1240px] mx-auto'>
            <Navbar></Navbar>
            <div className='  p-6 max-w-[1240px] bg-[#EDEDED] mx-auto text-center'>
                <div className='items-center '>
                    <img src={errorImage} alt="" className='md:pl-86' />
                </div>
                <div>
                    <h1 className='text-4xl text-[#001931] text-center font-bold p-4'>Oops, page not found!</h1>
                    <p className='text-center text-[#627382] pb-4'>The page you are looking for is not available.</p>
                    <Link to={`/`}><button className='btn border-none px-6 text-white bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]'>Go Back!</button></Link>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;