import React from 'react'
import {  NavLink } from 'react-router-dom'

function Navbar() {
  return (

    <nav className=' flex gap-5 p-3 border-b border-gray-300 shadow-sm px-6'>
      <NavLink to='/' className={({ isActive }) => isActive ? 'text-gray-700 hover:text-blue-600 text-md transition-colors duration-300 border-b  border-blue-700' : 'text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'}>Home</NavLink>
      <NavLink to='/' className={({ isActive }) => isActive ? 'text-gray-700 hover:text-blue-600 text-md transition-colors duration-300 border-b  border-blue-700' : 'text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'}>Home</NavLink>
      <NavLink to='/' className={({ isActive }) => isActive ? 'text-gray-700 hover:text-blue-600 text-md transition-colors duration-300 border-b  border-blue-700' : 'text-gray-700 hover:text-blue-600 text-md transition-colors duration-300'}>Home</NavLink>

      <NavLink to='/product' className={({ isActive }) => `text-gray-700 hover:text-blue-600 text-md transition-colors duration-300 ${isActive ? "border-b border-blue-600" : ""}`}>product</NavLink>
    </nav>
  )
}

export default Navbar
