import React, { useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import ratingsIcon from '../../assets/icon-ratings.png';
import downloadIcon from '../../assets/icon-downloads.png';
import reviewIcon from '../../assets/icon-review.png';
import Ratings from '../Ratings/Ratings';
import { addToStoredDb } from '../../Utility/addToDb';
const AppsDetails = () => {
    const { id } = useParams();
    const appId = parseInt(id)
    const data = useLoaderData();
    const singleApp = data.find(app => app.id === appId);
    const { title, image, companyName, downloads, ratingAvg, reviews, description, ratings, size } = singleApp
     const [isInstalled, setIsInstalled] =useState(false);
    const handleInstalled=(id)=>{
        addToStoredDb(id);
        setIsInstalled(true);

    }

    return (
        <div className='bg-[#EDEDED]'>
            <div className='md:flex justify-between items-center gap-2 p-4 '>
                <div className=' w-1.5/6'>
                    <img src={image} alt="" className='w-[320px]  m-4 p-2 bg-white shadow-md rounded-lg' />
                </div>
                <div className=' w-4/6 '>
                    <h1 className='text-xl font-semibold text-[#001931]'>{title}</h1>
                    <p className='mb-6 text-[#627382]'>Developed by: <span className='bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent '>{companyName}</span></p>
                    <div className='text-gray-300'>
                        <hr />
                    </div>
                    <div className='flex gap-16 items-center my-6'>
                        <div>
                            <img src={downloadIcon} alt="" />
                            <h1 className='text-[#001931]'>Downloads</h1>
                            <p className='text-4xl font-extrabold text-[#001931]'>{downloads} M</p>
                        </div>
                        <div>
                            <img src={ratingsIcon} alt="" />
                            <h1 className='text-[#001931]'>Average Ratings</h1>
                            <p className='text-4xl font-extrabold text-[#001931]'>{ratingAvg}</p>
                        </div>
                        <div>
                            <img src={reviewIcon} alt="" />
                            <h1 className='text-[#001931]'>Total Reviews</h1>
                            <p className='text-4xl font-extrabold text-[#001931]'>{reviews}</p>
                        </div>
                    </div>
                    <button onClick={()=>{handleInstalled(id)}} className={`btn border-none text-white ${isInstalled ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#00d390] hover:bg-[#00b377]'}`}> {isInstalled ? 'Installed' : `Install Now (${size}MB)`}</button>
                </div>
            </div>

            <div className='text-gray-300'>
                <hr />
            </div>

            <div>
                <h1 className='text-2xl font-bold text-[#001931] my-4 pl-4'>Ratings</h1>
            </div>

            <div>
                {
                    ratings.slice().reverse().map(rat => <Ratings key={rat.name} rat={rat}></Ratings>)
                }
            </div>

            <div className='text-gray-300 my-4'>
                <hr />
            </div>

            <div className='p-4'>
                <h1 className='text-2xl font-bold text-[#001931] my-4 '>Description</h1>
                <p className='text-[#627382] pb-4'>{description}</p>
            </div>
        </div>
    );
};

export default AppsDetails;