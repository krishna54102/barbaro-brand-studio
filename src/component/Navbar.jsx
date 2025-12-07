import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <section className='text-black'>
        <nav className='fixed top-0 left-0 right-0 bg-white text-black h-28 flex w-full z-50'>
          <div className='pl-18 py-3 flex gap-3 items-center font-serif text-xl'>
            <div className='flex text-[25px] justify-center items-center w-13 h-13 bg-black'>
              <Link className='font-serif bg-black text-white'>B</Link>
            </div>
            <Link>Barbaro Brand Studio</Link>
          </div>
     <div className='flex items-center justify-end gap-10 text-thin text-xl w-[54em]  '>
            <Link className='text-black hover:text-gray-500' to='/Work'>Work</Link>
            <Link className='text-black hover:text-gray-500' to='/About'>About</Link>
            <Link className='text-black hover:text-gray-500' to='/Contact'>Contact</Link>
          </div>
        </nav>
      </section>
    </>
  )
}

export default Navbar
