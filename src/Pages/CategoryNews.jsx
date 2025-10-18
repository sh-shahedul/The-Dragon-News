import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../Components/NewsCard';

const CategoryNews = () => {
    const {id}=useParams()
    const newid= Number(id)
    const data = useLoaderData()
    // console.log(id,data)
    const  [categoryNews,setCategoryNews]=useState([])

    useEffect(()=>{
      if(id=="0"){
          setCategoryNews(data)
          return
      }
      else if(id=="1"){
         const filteredData = data.filter(news=>news.others.is_today_pick==true)
         setCategoryNews(filteredData)
         return
      }else{
     const filteredData = data.filter(news=>news.category_id == newid)
    console.log(filteredData)
    setCategoryNews(filteredData)
      }

    

    },[data, id,newid])
    return (
        <div>
           <div>
             <h1 className='font-bold mb-5'>  Total  <span className='text-red-600'>({categoryNews.length})</span> <span className='text-sm text-accent font-semibold'>News Found</span></h1>
           </div>

            <div>
                {
                    categoryNews.map(news=><NewsCard key={news.id} news={news}></NewsCard>)
                }
            </div>

        </div>
    );
};

export default CategoryNews;