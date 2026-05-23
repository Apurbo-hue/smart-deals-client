import React, { Suspense } from 'react';
import LatestProducts from '../LatestProducts/LatestProducts';


const latestProductsPromise = fetch('http://localhost:3000/latest-products').then(res => res.json())

const Home = () => {
    return (
        <div>

            <Suspense fallback={<div className="flex justify-center items-center h-40">
                <span className="loading loading-ring loading-xl"></span>
            </div>}>
                <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
            </Suspense>
        </div>
    );
};

export default Home;