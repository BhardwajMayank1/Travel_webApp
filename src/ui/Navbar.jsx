import React from 'react'


const Navbar = () => {
  return (
    <nav className='flex items-center justify-between px-8 py-4 bg-white shadow fixed z-10 top-0 right-0 left-0'>

      <div className="text-2xl font-bold text-blue-600">Its a logo</div>

      <ul className="flex items-center gap-8">
        <li className="text-gray-700 hover:text-blue-600 font-medium">Home</li>
        <li className="text-gray-700 hover:text-blue-600 font-medium">About</li>
        <li className="text-gray-700 hover:text-blue-600 font-medium">Contact</li>
      </ul>

    </nav>
  )
}

export default Navbar