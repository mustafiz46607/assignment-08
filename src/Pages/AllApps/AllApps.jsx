import React from 'react';
import downloadIcon from "../../assets/icon-downloads.png"
import ratings from "../../assets/icon-ratings.png"
import { Link } from 'react-router';
const AllApps = ({app}) => {
    // console.log(app)
    const {title,image,downloads,ratingAvg}=app
    return (
        <div>
            <Link to={`/AppsDetails/${app.id}`}>
            <div className='bg-[#EDEDED]'>
                <div className="my-2 card bg-white md:w-70 shadow-md ">
                    <figure className="p-4 m-2 rounded-lg bg-[#d9d9d9] ">
                        <img
                            src={image}
                            alt="apps image"
                            className="rounded-xl  md:w-[240px] " />
                    </figure>
                    <div className=" m-4 text-start">
                        <h2 className="card-title text-[#001931] text-xl font-semibold">{title}</h2>

                        <div className="flex justify-between items-center ">
                            <div className='flex justify-around items-center'>
                                <img className='w-[20px] mx-2' src={downloadIcon} alt="" />
                                <p className='font-semibold text-md text-[#00d390]'>{downloads}M</p>
                            </div>
                            <div className='flex justify-around items-center'>
                                <img className='w-[20px] mx-2' src={ratings} alt="" />
                                <p className='font-semibold text-md text-[#ff8811]'>{ratingAvg}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
        </div>
    );
};

export default AllApps;