import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/user.png'
const NavBar = () => {
    return (
        <div className='md:flex justify-between items-center p-3 '>
            <div></div>
            <div className='flex gap-10  ml-40 text-gray-600 text-base'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
                
            </div>
            <div className='flex gap-7 items-center'>
                <img src={user} alt="" />
                <button className='btn btn-primary px-10'>LogIn</button>
            </div>
        </div>
    );
};

export default NavBar;