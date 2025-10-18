import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex  items-center gap-5 bg-base-200 p-4 mt-8'> 
            <p className='text-base-100 bg-secondary px-4 py-3'>Latest</p>
            <Marquee>
                <div className=' flex gap-10'>
                    <p className="text-gray-700 text-lg font-semibold">
UN warns global leaders about rising climate disasters as world faces record heatwaves, floods, and food insecurity this year.
</p>

<p className="text-gray-700 text-lg font-semibold">
World Bank announces new $5 billion fund to support developing nations struggling with post-pandemic economic recovery and inflation.
</p>

<p className="text-gray-700 text-lg font-semibold">
Peace talks resume between Russia and Ukraine amid growing international pressure for ceasefire and humanitarian aid expansion.
</p>

<p className="text-gray-700 text-lg font-semibold">
NASA confirms discovery of potential Earth-like planet orbiting nearby star, sparking hope for future human space exploration.
</p>
                </div>
            </Marquee>
        </div>
    );
};

export default LatestNews;