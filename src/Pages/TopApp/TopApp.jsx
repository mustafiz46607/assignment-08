
import { Link } from 'react-router';
import downloadIcon from '../../assets/icon-downloads.png';
import ratings from '../../assets/icon-ratings.png';

const TopApp = ({ singleApp }) => {
    // const data=use(appPromise)
    // console.log(singleApp)
    return (
        <Link to={`/AppsDetails/${singleApp.id}`}>
            <div className='bg-[#EDEDED]'>
                <div className="my-2 card bg-white md:w-70 shadow-md ">
                    <figure className="p-4 m-2 rounded-lg bg-[#d9d9d9] ">
                        <img
                            src={`${singleApp.image}`}
                            alt="apps image"
                            className="rounded-xl  md:w-[240px] " />
                    </figure>
                    <div className=" m-4 text-start">
                        <h2 className="card-title text-xl text-[#001931] font-semibold">{singleApp.title}</h2>

                        <div className="flex justify-between items-center ">
                            <div className='flex justify-around items-center'>
                                <img className='w-[20px] mx-2' src={downloadIcon} alt="" />
                                <p className='font-semibold text-md text-[#00d390]'>{singleApp.downloads}</p>
                            </div>
                            <div className='flex justify-around items-center'>
                                <img className='w-[20px] mx-2' src={ratings} alt="" />
                                <p className='font-semibold text-md text-[#ff8811]'>{singleApp.ratingAvg}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default TopApp;