import React from 'react';

const Ratings = ({ rat }) => {
    // console.log(rat)
    const { name, count } = rat
    return (
        <div className='bg-[#EDEDED]'>
            
            <div className='w-full p-4 '>
                <div className='flex items-center'>
                    <span className='text-xl mr-3 text-[#627382]'>{name}</span> <progress className="progress progress-warning w-7/8 h-[20px] m-2" value={count} max="1500"></progress>
                </div>

            </div>
        </div>
    );
};

export default Ratings;