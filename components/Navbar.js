import React from 'react'

const Navbar = ({ className = '' }) => {
  return (
    <nav className={`bg-black w-full text-white p-5 justify-between flex px-8 items-center sticky top-0 z-50 ${className}`}>
      <div className="logo font-bold text-2xl">
        GetMeaChai
      </div>
      <ul className='flex gap-8'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Sign Up</li>
        <li>Login</li>
      </ul>
    </nav>
  )
}

export default Navbar
