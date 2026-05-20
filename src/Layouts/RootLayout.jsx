import React from 'react';
import { Outlet } from 'react-router';
import Nabvar from '../Components/Navbar/Nabvar';

const RootLayout = () => {
    return (
        <div>
            <Nabvar></Nabvar>
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayout;