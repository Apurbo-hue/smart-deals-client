import React, { use } from 'react';
import Products from './Products';

const LatestProducts = ({ latestProductsPromise }) => {
    const latestProducts = use(latestProductsPromise);
    // console.log(latestProducts)
    return (
        <div >
            <h1 className='text-center text-5xl font-bold mb-4'>Latest <span className='text-primary'>Products</span></h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 place-items-center items-stretch max-w-8/12 mx-auto'>

            {
                latestProducts.map(products=><Products key={products._id} products={products}></Products>)
            }
            </div>
            
        </div>
    );
};

export default LatestProducts;