import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='border py-2 flex justify-center gap-6'>
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={'/add-services'}>Add Services</NavLink>
        </div>
    );
};

export default Navbar;