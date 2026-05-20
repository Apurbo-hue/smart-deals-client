import React, { use } from 'react';
import { Link } from 'react-router';

const Products = ({ products }) => {
    const { _id, title, image, description, price_min, price_max } = products
    // const bidsPromise = fetch(`http://localhost:3000/products/bids/${_id}`).then(res => res.json());
    // console.log(title)
    return (
        <div className="card bg-base-100 w-96 shadow-sm border pt-2">
            <figure className="px-4 pt-4 max-h-50">
                <img
                    src={image}
                    alt="Not found"
                    className="rounded-xl" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>{description}</p>
                <p>Price: <span className='text-primary'>${price_min} - ${price_max}</span></p>
                <div className="card-actions">
                    <Link to={`/productDetails/${_id}`} className="btn bg-primary-gradient w-full">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Products;