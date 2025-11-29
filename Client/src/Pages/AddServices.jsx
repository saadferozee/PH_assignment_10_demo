import React from 'react';
import axios from 'axios';

/**
 * Name
 * Category (dropdown: Pets, Foods, Accessories, Care Products)
 * Price (0 if Pets is selected)
 * Location
 * Description
 * PhotURL
 * Date (Pick Up)
 * Email (current user email, read only)
 * 
 */

const AddServices = () => {


    const handleSubmit = e => {
        e.preventDefault();

        const form = e.target;

        const name = form.name.value;
        const category = form.category.value;
        const price = parseInt(form.price.value);
        const location = form.location.value;
        const description = form.description.value;
        const photoURL = form.photoURL.value;
        const date = form.date.value;
        const email = form.email.value;

        const formData = {
            name, category, price, location, description, photoURL, date, email
        }
        console.log(formData);

        // start posting to database
        axios.post('http://localhost:3000/services', formData)
            .then(res => {
                console.log(res);
            })
    }


    return (
        <div>
            <form onSubmit={handleSubmit} className='w-[55%] mx-auto p-7'>
                <fieldset className='border p-6 flex flex-col gap-3'>
                    <legend>Add Services</legend>

                    <div className='flex flex-col'>
                        {/* Name  */}
                        <label>Name</label>
                        <input type="text" name="name" className='border p-1' />
                    </div>

                    <div className='flex flex-col'>
                        {/* category  */}
                        <label>Category</label>
                        <select name="category" id="category-input" className='border p-1'>
                            <option value="">Select Category</option>
                            <option value="pet">Pet</option>
                            <option value="foods">Foods</option>
                            <option value="accessories">Accessories</option>
                            <option value="care-products">Care Products</option>
                        </select>
                    </div>

                    <div className='flex flex-col'>
                        {/* price  */}
                        <label>Price</label>
                        <input type="number" name='price' className='border p-1' defaultValue={0} />
                    </div>

                    <div className='flex flex-col'>
                        {/* location */}
                        <label>Location</label>
                        <input type="text" name="location" id="location-input" className='border p-1' />
                    </div>

                    <div className='flex flex-col'>
                        {/* description  */}
                        <label>Description</label>
                        <textarea name="description" id="description-input" className='border p-1'></textarea>
                    </div>

                    <div className='flex flex-col'>
                        {/* photo  */}
                        <label>PhotoURL</label>
                        <input type="text" name='photoURL' id='photoURL-input' className='border p-1' />
                    </div>

                    <div className='flex flex-col'>
                        {/* date  */}
                        <label>Date</label>
                        <input type="date" name='date' id='date-input' className='border p-1' />
                    </div>

                    <div className='flex flex-col'>
                        {/* email  */}
                        <label>Email</label>
                        <input type="email" name="email" id="email-input" className='border p-1' />
                    </div>

                    <button type='submit' className='btn btn-outline mt-2 rounded-none'>Add Service</button>
                </fieldset>
            </form>
        </div>
    );
};

export default AddServices;