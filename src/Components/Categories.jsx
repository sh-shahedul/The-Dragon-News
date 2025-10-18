import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromise = fetch('/categories.json').then(res=>res.json())
console.log(categoryPromise)




const Categories = () => {

    const category = use(categoryPromise)
    console.log(category)
    return (
        <div>
            <div className='font-bold'>
            <h1>All Categories ({category.length})</h1>

            
        </div>
            <div className='grid grid-cols-1 '>
                 {
                category.map(cat=>
                <NavLink 
                key={cat.id} 
                className={' mt-5  w-full text-left pl-15 py-2 bg-base-100 text-accent hover:bg-base-200 ' }
                to={`/category/${cat.id}`}
                > {cat.name}</NavLink>)
                 }
            </div>
        </div>
    );
};

export default Categories;