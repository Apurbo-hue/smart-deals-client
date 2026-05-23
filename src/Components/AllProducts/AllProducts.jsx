import React, { Suspense, use, useEffect, useState } from 'react';
import Products from '../LatestProducts/Products';


const AllProducts = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/products')
            .then(res => res.json())
            .then(data => {
            setProducts(data)
        })
    },[])
    //    console.log(products)
    return (
        <div >
            <h1 className='text-center text-5xl font-bold mb-4'>All <span className='text-primary'>Products ({products.length})</span></h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-4 place-items-center items-stretch max-w-10/12 mx-auto'>

            {
                products.map(products=><Products key={products._id} products={products}></Products>)
            }
            </div>
            
        </div>
    
    );
};

export default AllProducts;