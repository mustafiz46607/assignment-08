import React from 'react';
import Banner from '../../components/Banner/Banner';
import TopApps from '../TopApps/TopApps';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    const appPromise=fetch('/all_apps_data.json').then(res=>res.json())
    
    
    // console.log(data)
    return (
        <div>
            <Banner></Banner>
            <TopApps data={data} appPromise={appPromise}></TopApps>
        </div>
    );
};

export default Home;