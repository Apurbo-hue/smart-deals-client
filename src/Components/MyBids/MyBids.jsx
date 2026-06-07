import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';
import axios from 'axios';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const MyBids = () => {

    const { user } = useContext(AuthContext)
    const [myBids, setMyBids] = useState([]);
    const axiosSecure = useAxiosSecure();

    // console.log(user.email);

    // console.log("token", user.accessToken);

    //useEffect to fetch data by the email using the locastorage
    // useEffect(() => {
    //     fetch(`http://localhost:3000/bids/?email=${user?.email}`, {
    //         headers: {
    //             authorization:`Bearer ${localStorage.getItem('token')}`
    //         }
    //     }
    //     )
    //         .then(res => res.json())
    //         .then(data => {
    //             setMyBids(data)
    //         });
    // },[user?.email])

    useEffect(() => {

        axiosSecure.get(`bids/?buyer_email=${user?.email}`)
            .then(data => {
                // console.log(data)
               setMyBids(data.data)
            })
        
        // if (user?.email) {
        //     fetch(`http://localhost:3000/bids/?buyer_email=${user?.email}`, {
        //         headers: {
        //             authorization:`Bearer ${user.accessToken}`
        //         }
        //     }
        //     )
        //         .then(res => res.json())
        //         .then(data => {
        //             setMyBids(data)
        //             console.log(data)
        //         });
        // }

    }, [user?.email,user?.accessToken,axiosSecure])


    const handleDelete = (_id) => {
        // console.log('delete clicked', _id);

        //re confirm if the user want to deleter the bid
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {

            if (result.isConfirmed) {

                //delete operation using the axios
                axiosSecure.delete(`/bids/${_id}`)
                    .then(data => {
                        if (data.data.deletedCount) {
                        //show delete success operation
                            Swal.fire({
                                title: "Bid was deleted !",
                                icon: "success",
                                timer: 1500
                            });
                            const remainingBids = myBids.filter(myBid => myBid._id !== _id)
                            setMyBids(remainingBids);
                        }
                })

                //delete operation by id using the normal fetch

                // fetch(`http://localhost:3000/bids/${_id}`, {
                //     method: "DELETE"
                // })
                //     .then(res => res.json())
                //     .then(data => {
                //         if (data.deletedCount) {

                //             //show delete success operation
                //             Swal.fire({
                //                 title: "Bid was deleted !",
                //                 icon: "success",
                //                 timer: 1500
                //             });
                //             const remainingBids = myBids.filter(myBid => myBid._id !== _id)
                //             setMyBids(remainingBids);
                //         }
                //     })
            }
        });
    }

    return (
        <div className='max-w-9/12 mx-auto'>
            <div className="overflow-x-auto ">
                <h1 className='text-center text-5xl'>My Bids: {myBids.length}</h1>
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
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    {myBids.map((myBid, index) => (
                        <tbody>
                            {/* row  */}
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
                                                    src={myBid.buyer_image}
                                                    alt="Avatar Tailwind CSS Component" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{myBid.buyer_name}</div>
                                            <div className="text-sm opacity-50">{myBid.buyer_location}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span>{myBid.buyer_email}</span>
                                </td>
                                <td><span>$ {myBid.bid_price}</span></td>
                                <td><span>{myBid.status === "pending" ?
                                    <div className="badge badge-warning">{myBid.status}</div>
                                    : <div className="badge badge-success">{myBid.status}</div>}</span></td>
                                <th>
                                    <button onClick={() => { handleDelete(myBid._id) }} className="btn btn-outline btn-error btn-xs">Delete</button>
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

export default MyBids;