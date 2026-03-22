import React from 'react'

const Testimonial = (props) => {
  return (
    <div className=' w-90 h-60 rounded items-center justify-between border-dashed border-gray-400 border-2 relative shadow-lg hover:shadow-2xl'>
      <div >
        <div className='p-3'>{props.rating}</div>
        <div className='p-3 text-gray-500 text-pretty '>{props.desc}</div>
      </div>
      <div id='bottom'>
        <div className='absolute top-45 left-8'>{props.user}</div>
        <div className='absolute top-45 left-30 font-thin  '>{props.name}</div>
        <div className='absolute top-50 left-30 text-sm text-gray-400'>{props.state}</div>
      </div>
    </div>
  )
}

export default Testimonial



