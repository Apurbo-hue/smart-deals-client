import axios from 'axios';
import React from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../hooks/useAuth';
// import useAxios from '../../hooks/useAxios';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const CreateAProduct = () => {

    const { user } = useAuth();
    const  instance  = useAxiosSecure();

    const handleCreateProduct = (e) => {
        e.preventDefault();
        console.log("button clicked")
        const title = e.target.title.value;
        const image = e.target.image.value;
        const price_min = e.target.price_min.value;
        const price_max = e.target.price_max.value;
        const location = e.target.location.value;
        const seller_contact = e.target.contact.value;
        const newProduct = {
            title, image, price_min, price_max,
            email: user.email,
            location,
            created_at:new Date().toISOString(),
            seller_name: user.displayName,
            seller_contact
         }
        console.log(newProduct);

        // create product using the nomal axios
        // axios.post("http://localhost:3000/products", newProduct)
        //     .then(data => {
        //         if (data.data.insertedId) {
        //             console.log(data)
        //             Swal.fire({
        //                 icon: "success",
        //                 title: "Your product has been submitted",
        //                 showConfirmButton: false,
        //                 timer: 1500
        //             });
        //         }
        //     });

        //crete product using the axios instance
        instance.post("/products", newProduct)
        .then(data => {
                if (data.data.insertedId) {
                    console.log(data.data)
                    Swal.fire({
                        icon: "success",
                        title: "Your product has been submitted",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }
    return (
        <div className='w-8/9 md:w-1/4 mx-auto'>
            <form onSubmit={handleCreateProduct}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                    <legend className="fieldset-legend text-center text-4xl">Create A Product</legend>

                    <label className="label">Name</label>
                    <input type="text" className="input w-full" name='title' placeholder="Name" />

                    <label className="label">Image</label>
                    <input type="text" className="input w-full" name='image' placeholder="Image URL" />

                    <label className="label">Location</label>
                    <input type="text" className="input w-full" name='location' placeholder="Location" />

                    <label className="label">Minimum price</label>
                    <input type="text" className="input w-full" name='price_min' placeholder="Minimum Price" />

                    <label className="label">Maximum Price</label>
                    <input type="text" className="input w-full" name='price_max' placeholder="Maximum Price" />

                    <label className="label">Contact No</label>
                    <input type="text" className="input w-full" name='contact' placeholder="Contact No." />

                    <button type='submit' className="btn btn-neutral mt-4 bg-primary-gradient">Add the product</button>
                </fieldset>

            </form>
        </div>
    );
};

export default CreateAProduct;