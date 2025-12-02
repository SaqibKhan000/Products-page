import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div>
      <nav className='bg-black/90 p-4 flex items-center justify-between'>
          <h1 className='w-[30%] text-3xl font-bold text-white'>MSK</h1>
        <ul className='flex w-[70%] items-center justify-start gap-5'>
          <li><NavLink to='/' className={({isActive}) => `${isActive ? 'font-medium  bg-gray-800 p-2 rounded' : 'bg-transparent'} text-white text-2xl`}>Home</NavLink></li>

          <li><NavLink to='/products' className={({isActive}) => `${isActive ? 'font-medium bg-gray-800 p-2 rounded' : 'bg-transparent'} text-white text-2xl`}>Products</NavLink></li>
        </ul>
      </nav>
    </div>
  )
}

export default Nav
