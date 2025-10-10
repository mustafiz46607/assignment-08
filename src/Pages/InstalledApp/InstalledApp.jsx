import React from 'react';
import downloadIcon from "../../assets/icon-downloads.png"
import ratingIcon from "../../assets/icon-ratings.png"

const InstalledApp = ({ singleApp ,handleUninstall }) => {
    // console.log(singleApp)
    const {title,image,downloads,ratingAvg,size}=singleApp
    return (
        <div>
            <ul className="list bg-white rounded-box shadow-md m-2">
                <li className="list-row">
                    <div><img className="size-10 rounded-box" src={image} /></div>
                    <div>
                        <div className='text-md font-semibold text-[#001931]'>{title}</div>
                        <div className="text-xs uppercase font-semibold opacity-60 flex gap-2">
                           <img src={downloadIcon} alt="" className='w-[15px] '/> <p className='md:pr-4 text-[#001931]'>{downloads} M</p>
                           <img src={ratingIcon} alt="" className='w-[15px] '/> <p className='md:pr-4 text-[#001931]'>{ratingAvg}</p>
                            <p>{size} MB</p>
                        </div>
                    </div>
                    <button onClick={() => handleUninstall(singleApp.id)} className="btn bg-[#00d390] text-white border-none"> Uninstall</button>
                </li>
            </ul>
        </div>
    );
};

export default InstalledApp;