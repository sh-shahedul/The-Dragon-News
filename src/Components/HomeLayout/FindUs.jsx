import React from 'react';
import facebook from '../../assets/fb.png'
import twitter from '../../assets/twitter.png'
import instagram from '../../assets/instagram.png'
const FindUs = () => {
    return (
        <div>
             <div>
                <h1 className='font-bold'> Find us On</h1>
             </div>
             <div className='mt-5'>
                <div className="join join-vertical w-full">
                  <button className="btn join-item justify-start bg-base-100 p-8 text-lg text-accent font-semibold "><img className='bg-base-200 rounded-full py-2 px-3 ' src={facebook} alt="" /> Facebook</button>
                  <button className="btn join-item justify-start bg-base-100 p-8 text-lg text-accent font-semibold "> <img className='bg-base-200 rounded-full py-3 px-3 ' src={twitter} alt="" />Twitter</button>
                  <button className="btn join-item justify-start bg-base-100 p-8 text-lg text-accent font-semibold "> <img className='bg-base-200 rounded-full py-3 px-3 ' src={instagram} alt="" />Instagram</button>
                </div>
             </div>
        </div>
    );
};

export default FindUs;

