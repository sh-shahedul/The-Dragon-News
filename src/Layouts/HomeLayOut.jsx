import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import NavBar from '../Components/NavBar';
import Leftaside from '../Components/HomeLayout/Leftaside';
import RightAside from '../Components/HomeLayout/RightAside';

const HomeLayOut = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto my-3'>
                    <LatestNews></LatestNews>
                </section>
               <nav className='w-11/12 mx-auto my-3'>
                <NavBar></NavBar>
               </nav>
            </header>
            <menu className='w-11/12 mx-auto my-3 grid grid-cols-12 gap-10'>
               <aside className='col-span-3'>
                <Leftaside></Leftaside>
               </aside>
             <section className='col-span-6'>
                <Outlet></Outlet>
             </section>
             <aside className='col-span-3'>
                <RightAside></RightAside>
             </aside>
            </menu>
        </div>
    );
};

export default HomeLayOut;