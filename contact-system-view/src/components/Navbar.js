import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-emerald-950 h-14 px-16 items-center flex'>
      <h1 className='text-3xl font-bold text-green-200'> Contacts Register </h1>
      <div className='space-x-4 ml-auto'>
        <a className='hover:text-cyan-500' href='/'> Home </a>
        <a className='hover:text-cyan-500' href='/'> Profile </a>
        <a className='hover:text-cyan-500' href='/'> Logout </a>

      </div>
    </div>
  )
}

export default Navbar