import React, { useState } from 'react'
import { FaArrowRightLong, FaSackXmark, FaBars, FaXmark } from 'react-icons/fa6'
const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false)
  return (
    <div className='w-full fixed top-0 z-50 backdrop-blur-2xl'>
      <div className=' flex items-center justify-between px-6 py-8 sm:px-12 md:px-24 lg:px-40'>
        { /* left section */}
        <div>
          <span className=' text-3xl font-bold text-dark'>Brightmatter.io  </span>
          <div className='w-4 h-4 bg-family rounded-full '> </div>

        </div>

        { /* Mid section*/}
        <div className='hidden md:flex items-center space-x-6 text-dark/80 font-semibold'>
          <a href="#Home">Home</a>
          <a href="#Services">Services</a>
          <a href="#work">Our Work</a>
          <a href="#Contact">Contact Us</a>
        </div>
        {/* right section buttons */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-6 py-2.5 bg-family text-dark font-semibold rounded-full cursor-pointer flex items-center gap-2"
          >
            Contact Me
            <FaArrowRightLong />
          </a>
        </div>
        { /* Mobile version*/}
        <div className='md:hidden'>
          {
            showMenu ?
              <FaXmark onClick={() => setShowMenu(!showMenu)}
                className="text-xl text-dark" /> :
              <FaBars onClick={() => setShowMenu(!showMenu)}
                className='text-xl text-dark' />

          }
        </div>


      </div>

      { /*  Mobile version */}
      {
        showMenu && (
          <div className=' md:hidden  flex flex-col items-center justify-center space-y-6 fixed bg-family/50 w-64 top-0 right-0 h-screen '>

            <a onClick={() => setShowMenu(!showMenu)}
              href="#home">Home</a>
            <a onClick={() => setShowMenu(!showMenu)}
              href="#Services">Services</a>
            <a onClick={() => setShowMenu(!showMenu)}
              href="#work"> Our Work</a>
            <a onClick={() => setShowMenu(!showMenu)}
              href="#conatact"> Contact Us</a>
          </div>
        )
      }
    </div>
  )
}
export default Navbar