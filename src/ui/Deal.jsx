import React from 'react'

const Deal = (props) => {
  return (
    <div >
      <div className=' w-70 h-80 rounded items-center justify-between border-dashed border-green-400 border-2 relative'>
        <div className='absolute z-10 top-2 left-25 w-20 h-20 p-1 text-center text-2xl bg-amber-200 rounded-2xl'>{props.logo}</div>
        <h2 className='absolute z-10 top-25 left-15 text-xl font-medium '>{props.head}</h2>
        <h3 className='absolute z-10 top-32 p-5'>{props.des}</h3>
        <h3 className='absolute z-10 top-53 p-5'>{props.date}</h3>
        <button className='absolute z-10 top-68 left-25 bg-green-300 rounded-2xl p-1 w-28'>Claim Offer</button>
         </div>
    </div>
  )
}

export default Deal
