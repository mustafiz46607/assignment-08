import React from 'react';
import playStore from "../../assets/playstore.png";
import appleStore from "../../assets/applestore.png";
import heroImage from "../../assets/hero.png"
import { Link } from 'react-router';
const Banner = () => {
    return (
        <div className='max-w-[1240px] mx-auto bg-[#EDEDED]'>
            <div className=" bg-[#EDEDED] p-10">
                <div className=" text-center">
                    <div className="">
                        <h1 className="text-5xl font-bold text-[#001931]">We Build <br /><span className=' bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent'>Productive</span> Apps</h1>
                        <p className="py-6 text-[#627382]">
                            At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.
                        </p>
                        <Link to={'https://play.google.com/store/games?hl=en'}><button className="btn border-none text-[#001931] bg-white m-2"> <img src={playStore} alt="" />Google Play</button></Link>
                       <Link to={'https://www.apple.com/store'}> <button className="btn border-none text-[#001931] bg-white m-2"> <img src={appleStore} alt="" />App Store</button> </Link>
                    </div>
                </div>
            </div>
            <div className='  bg-[#EDEDED]'><img src={heroImage} className='md:pl-35  ' alt="" /></div>
            <div className='bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] p-6'>
                <h1 className='text-4xl font-bold text-white text-center'>Trusted by Millions, Built for You</h1>

                <div className='flex justify-around items-center md:p-5 text-white'>
                    <div className="text-center">
                        <div className="">Total Downloads</div>
                        <div className="md:text-5xl font-extrabold">29.6M</div>
                        <div className="">21% more than last month</div>
                    </div>

                    <div className="text-center">
                        <div className="">Total Reviews</div>
                        <div className="md:text-5xl font-extrabold">906K</div>
                        <div className="">46% more than last month</div>
                    </div>

                    <div className="text-center">
                        <div className="">Active Apps</div>
                        <div className="md:text-5xl font-extrabold">132+</div>
                        <div className="">31 more will Launch</div>
                    </div>
                </div>
            </div>
        </div>


    );
};

export default Banner;