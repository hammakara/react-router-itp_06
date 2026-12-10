import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (

    <nav className=' flex gap-5 p-3 border-b border-gray-300 shadow-sm px-6'>
      <Link to='/' className='text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'>Home</Link>
      <Link to='/about' className='text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'>About</Link>
      <Link to='/contact' className='text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'>Contact</Link>
      <Link to='/product' className='text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'>Product</Link>
    </nav>
  )
}

export default Navbar
