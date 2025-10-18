import React, { Suspense } from 'react';
import Categories from '../Categories';

const Leftaside = () => {
    return (
        <div className='sticky h-fit top-0'>
           <Suspense fallback={<progress className="progress w-56"></progress>}>
             <Categories></Categories>
           </Suspense>
        </div>
    );
};

export default Leftaside;