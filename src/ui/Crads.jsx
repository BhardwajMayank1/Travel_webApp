import React from 'react'
import { CircleStar } from 'lucide-react';

const Crads = (props) => {
    
  return (
    <div>
      <div>
      <div className='relative mt-10 '>
            <img  className='rounded-t-2xl h-65 w-full overflow-hidden bg-gray-200' src = {props.img} alt='card pic'/> 
            
            <div className='absolute z-10 top-5 left-52 text-black bg-amber-50 p-1  rounded-2xl flex gap-2'><CircleStar /> {props.rating}</div>
           
            </div>
             <div className='relative '>
                <div className='absolute z-10 top-1 m-2 '>{props.place}</div>
                <div className='absolute z-10 top-1 left-52 m-2'>{props.price}</div>
                <div className='absolute z-10 top-10  m-2 text-sm text-gray-500'>{props.des}</div>
                <div className='absolute z-10 top-23 m-3 '>{props.day}</div>
                <button className='absolute z-10 top-23 left-38 text-sm m-3 bg-green-300 p-2 rounded-2xl'>View Details</button>
            </div>
            </div>
     
    </div>
  )
}

export default Crads
