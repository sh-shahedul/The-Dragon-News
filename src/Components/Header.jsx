import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';
const Header = () => {
    const today = new Date();
    const day = format(today, "EEEE");
    const rest = format(today , "MMMM dd , yyyy");
    return (
        <div className=' flex flex-col justify-center items-center mt-10'>
           <img className='w-[400px]' src={logo} alt="" />
           <p className='text-lg text-accent font-medium'>Journalism Without Fear or Favour</p>
           <p className='text-gray-400 text-xl font-medium'>
            <span className='text-black'> {day} , </span>  {rest}
            </p>


            
        </div>
    );
};

export default Header;