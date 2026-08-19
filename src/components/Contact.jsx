
import React from 'react'
import { FaUser, FaEnvelope } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'

export const Contact = () => {
  return (
    <div id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-dark mb-6">
            Reach out to us
          </h1>

          <p className="text-dark/60 max-w-xl mx-auto">
            Lets talk! Whether it's a quick question or a big project,
            we're just a message away.
          </p>
        </div>

        {/* Contact form */}
        <div className="max-w-2xl mx-auto">
          <form action="">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Full name field */}
              <div>
                <label htmlFor="name" className="block mb-2 text-dark">
                  Your Name
                </label>

                <div className="flex items-center gap-4 py-2 pl-4 rounded border border-dark/40">
                  <FaUser />

                  <input
                    id="name"
                    className="w-full outline-none placeholder:text-dark/60 placeholder:text-sm"
                    placeholder="Enter your name"
                    type="text"
                  />
                </div>
              </div>

              {/* Email field */}
              <div>
                <label htmlFor="email" className="block mb-2 text-dark">
                  Your E-mail
                </label>

                <div className="flex items-center gap-4 py-2 pl-4 rounded border border-dark/40">
                  <FaEnvelope />

                  <input
                    id="email"
                    className="w-full outline-none placeholder:text-dark/60 placeholder:text-sm"
                    placeholder="Enter your e-mail"
                    type="email"
                  />
                </div>
              </div>

            </div>
            <div className=' mt-6'>
                <label htmlFor="" className='block mb-2 text-dark'> Your Message</label>
                <textarea className='w-full h-40 px-6 py-6 outline-none border border-dark/40 rounded' placeholder='Enter you message'></textarea>

            </div>
            <button className=' bg-family px-6 py-2.5 rounded-full text-dark font-smibold cursor-pointer  flex items-center gap-2 mt-6'>
                Submit
                <FaArrowRightLong/>
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
