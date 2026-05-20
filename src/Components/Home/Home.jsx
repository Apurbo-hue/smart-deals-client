import React, { Suspense } from 'react';
import LatestProducts from '../LatestProducts/LatestProducts';


const latestProductsPromise = fetch('http://localhost:3000/latest-products').then(res=>res.json())

const Home = () => {
    return (
        <div>
     
            <Suspense fallback={<h1 className='text-center'>Loading...</h1>}>
               <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
            </Suspense>
        </div>
    );
};

export default Home;