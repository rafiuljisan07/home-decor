import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const MainLayer = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar />
            <div className='max-w-screen-xl my-10 px-4 md:px-0 mx-auto flex-1'>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default MainLayer;