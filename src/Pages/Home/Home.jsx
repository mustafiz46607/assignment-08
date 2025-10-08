import React from 'react';
import Banner from '../../components/Banner/Banner';
import TopApps from '../TopApps/TopApps';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    
    // console.log(data)
    return (
        <div>
            <Banner></Banner>
            <TopApps data={data}></TopApps>
        </div>
    );
};

export default Home;