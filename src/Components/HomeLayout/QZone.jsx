import React from 'react';
import swim from '../../assets/swimming.png'
import classes from '../../assets/class.png'
import play from '../../assets/playground.png'
import bg from '../../assets/bg.png'
const QZone = () => {
    return (
       <div>
         <div className='bg-base-200'>
           <div className='p-6'>
             <h1 className='font-bold'>Q-Zone</h1>
           </div>
           <div className='flex flex-col p-6 gap-5' >
             <img src={swim} alt="" />
             <img src={classes} alt="" />
             <img src={play} alt="" />
             
           </div>
         
        </div>
           <div className=' mt-8'> 
            <img className='w-full' src={bg} alt="" />
           </div>
       </div>
    );
};

export default QZone;