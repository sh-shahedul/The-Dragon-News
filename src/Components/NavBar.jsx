import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userlogo from '../assets/user.png'
import { AuthContext } from '../Provider/AuthContext';
// import { AuthContext } from '../Provider/AuthProvider';
const NavBar = () => {
    const {user,signOutUser}=use(AuthContext)
    const handelSignout =()=>{
        signOutUser()
        .then(result=>{
            console.log(result.user)
        }).catch(error=>{
            console.log(error.message)
        })
    }
    return (
        <div className='md:flex justify-between items-center p-3 '>
            <div></div>
            <div className='flex gap-10  ml-90 text-gray-600 text-base'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
                
            </div>
            <div className='flex gap-7 items-center'>
                  <div className='font-bold text-secondary'>{user && user.displayName}</div>
                <img className='w-10 h-10 rounded-full' src={user ? user.photoURL: userlogo} alt="" />
                {
                    user ? <button onClick={handelSignout}  className='btn btn-primary px-10'>Logout</button>: <Link to='/auth/login' className='btn btn-primary px-10'>LogIn</Link>
                }
            </div>
        </div>
    );
};

export default NavBar;