import React, { useContext, useEffect, useRef, useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';
import { FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';


const ProductsDetails = () => {
    const product = useLoaderData();

    const { user } = useContext(AuthContext);
    const [productBids, setProductBids] = useState([])
    const navigate = useNavigate();

    // useEffect(() => {
    //     fetch(`http://localhost:3000/products/bids/${product._id}`, {
    //         headers: {
    //             authorization:`Bearer ${user.accessToken}`
    //         }
    //     })
    //         .then(res => res.json())
    //         .then(data => {
    //             // console.log(data)
    //             setProductBids(data)
    //         });
    // }, [product._id,user.accessToken])


    //loading the data of the using the axios 
    useEffect(() => {
        axios.get(`http://localhost:3000/products/bids/${product._id}`, {
            headers: {
                Authorization: `Bearer ${user.accessToken}`
            }
        })
            .then(data => {
                console.log("After the data using the axios ", data.data)
                setProductBids(data.data)
            })
    }, [product._id, user.accessToken])


    const modalRef = useRef(null);
    const handleBidModal = () => {
        modalRef.current.showModal();
    }
    // console.log(user);

    const handleBidSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        const location = e.target.location.value;
        // console.log(_id, name, email, bid);
        const newBid = {
            product: product._id,
            buyer_name: name,
            buyer_email: email,
            buyer_image: user?.photoURL,
            buyer_location: location,
            bid_price: bid,
            status: 'pending'
        }

        fetch('http://localhost:3000/bids', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {

                    //close the modal
                    modalRef.current.close();

                    //show the sweetalert
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your bid has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });

                    //add the new bid
                    newBid._id = data.insertedId
                    const uiNewBid = [...productBids, newBid];
                    uiNewBid.sort((a, b) => { return b.bid_price - a.bid_price })
                    setProductBids(uiNewBid)

                }
                console.log(data)
            })

        // console.log(newBid);
    }

    return (
        <div className='max-w-7xl mx-auto'>

            {/* product details card */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>

                {/* product details left side */}
                <div className='flex flex-col max-sm:items-center gap-4 px-6'>
                    <figure>
                        <img
                            className='max-h-90 w-full'
                            src={product.image} alt="" />
                    </figure>
                    <div className='flex justify-between'>
                        <p className='badge badge-soft badge-primary'>Condition: {product.condition}</p>
                        <p className='badge badge-soft badge-primary'> Usage: {product.usage}</p>
                    </div>
                    <p>
                        {product.description}
                    </p>
                </div>

                {/* product details right side */}
                <div className='flex flex-col mx-8 gap-4'>
                    <p onClick={() => navigate(-1)} className='flex items-center gap-2'><FaArrowLeft ></FaArrowLeft> Back to Products</p>


                    <h1 className='max-sm:text-center text-4xl'>{product.title}</h1>

                    {/* price range div */}
                    <div className="card card-border border-white bg-base-500 w-full">
                        <div className="card-body">
                            <h2 className="card-title text-green-400">$ {product.price_min} - {product.price_max}</h2>
                            <p>price starts from</p>
                        </div>
                    </div>

                    {/* product details div */}
                    <div className="card card-border border-white bg-base-500 w-full">
                        <div className="card-body">
                            <h2 className="card-title">Product Details</h2>
                            <p>Product ID: {product._id}</p>
                            <p>Posted: {product.created_at}</p>
                        </div>
                    </div>

                    {/* seller name,email and image div */}
                    <div className="card card-border border-white bg-base-500 w-full">
                        <div className="card-body">
                            <h2 className="card-title">Seller Information</h2>
                            <div className='flex gap-6 items-center'>
                                {/* seller image avatar */}
                                <div className="avatar">
                                    <div className="ring-primary ring-offset-base-100 w-16 rounded-full ring-2 ring-offset-2">
                                        <img src={product.seller_image} />
                                    </div>
                                </div>

                                {/* seller name and email */}
                                <div>
                                    <h1>{product.seller_name}</h1>
                                    <h1>{product.email}</h1>
                                </div>
                            </div>

                            <h1>Location: {product.location}</h1>
                            <h1>Contanct: {product.seller_contact}</h1>
                            <h1>Status: <span className='badge badge-warning'>{product.status}</span></h1>

                        </div>
                    </div>
                    {/* Open the modal by clicking the button*/}
                    <button className="btn bg-primary-gradient" onClick={() => { handleBidModal() }}>I want to buy this Product</button>
                </div>


            </div>


            {/* bids modal */}
            <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                    <h3 className="font-bold text-lg text-center">Bid Dialog</h3>
                    {/* <p className="py-4">Press ESC key or click the button below to close</p> */}
                    <div>

                        <form onSubmit={handleBidSubmit}>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                                <legend className="fieldset-legend text-center text-4xl">Give seller your offer price</legend>

                                <label className="label">Name</label>
                                <input type="text" className="input w-full" name='name' placeholder="Name" defaultValue={user?.displayName} readOnly />

                                <label className="label">Email</label>
                                <input type="email" className="input w-full" name='email' placeholder="Email" defaultValue={user?.email} readOnly />

                                <label className="label">Location</label>
                                <input type="text" className="input w-full" name='location' placeholder="Location" />

                                <label className="label">Place your bid</label>
                                <input type="text" className="input w-full" name='bid' placeholder="Enter your bid" />

                                <button type='submit' className="btn btn-neutral mt-4 bg-primary-gradient">Submit Bid</button>
                            </fieldset>

                        </form>
                        <div className='modal-action'>
                            <form method="dialog">
                                {/* if there is a button in form, it will close the modal */}
                                <button className="btn">Close</button>
                            </form>
                        </div>
                    </div>
                </div>
            </dialog>

            <h1>Bids for this products: {productBids.length}</h1>


            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                <label>
                                    No.
                                </label>
                            </th>
                            <th>Buyer Name</th>
                            <th>Buyer Email</th>
                            <th>Bid Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    {productBids.map((productBid, index) => (
                        <tbody>
                            {/* row 1 */}
                            <tr>
                                <th>
                                    <label>
                                        {index + 1}
                                    </label>
                                </th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={productBid.buyer_image}
                                                    alt="Avatar Tailwind CSS Component" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{productBid.buyer_name}</div>
                                            <div className="text-sm opacity-50">{productBid.buyer_location}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span>{productBid.buyer_email}</span>
                                </td>
                                <td><span>$ {productBid.bid_price}</span></td>
                                <th>
                                    <button className="btn btn-ghost btn-xs">action</button>
                                </th>
                            </tr>
                        </tbody>

                    ))
                    }
                </table>
            </div>



        </div>
    );
};

export default ProductsDetails;