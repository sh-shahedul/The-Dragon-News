import React from 'react';
import NavBar from '../Components/NavBar';
import { Outlet } from 'react-router';

const AuthLayOut = () => {
    return (
        <div className='bg-base-200 min-h-screen'>
             <header className='w-11/12 py-3'>
                <NavBar></NavBar>
             </header>
              <main>
                <Outlet></Outlet>
              </main>
        </div>
    );
};

export default AuthLayOut;
