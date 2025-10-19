import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import RightAside from '../Components/HomeLayout/RightAside';
import NewsDetailsCard from '../Components/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {

    const {id}=useParams();
    const data = useLoaderData()
    console.log(data,id)
    const [news,setnews]= useState({});

      useEffect(()=>{
         const newsDetails = data.find(singelNews =>singelNews.id==id)
         console.log(newsDetails)
         setnews(newsDetails)

      },[id,data])
    return (
        <div>
            <header>

                <Header></Header>

            </header>
            <div className='grid grid-cols-12 gap-10 py-10 w-11/12 mx-auto'>
                <section className='col-span-9'>
                    <h1 className='font-bold mb-5'>Dragon News</h1>

                    <div>
                        <NewsDetailsCard news={news}></NewsDetailsCard>
                    </div>
                </section>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </div>
        </div>
    );
};

export default NewsDetails;