import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    return (
        <div className='space-y-6 border border-gray-200 p-5'>
             <img className='w-full h-[380px] object-cover' src={news.image_url} alt="" />
             <h1 className='text-3xl font-bold'>{news.title}</h1>
             <p className='text-accent'>{news.details}</p>
             <Link to={`/category/${news.category_id}`} className='btn  btn-secondary hover:bg-red-200 hover:text-black '><FaArrowLeft /> All news in this category</Link>
        </div>
    );
};

export default NewsDetailsCard;