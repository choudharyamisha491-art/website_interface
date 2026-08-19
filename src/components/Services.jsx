import React from 'react'
import { services } from '../assets/assets'
export const Services = () => {
  return (
    <div id='Services' className='py-20'>
        <div className='container mx-auto  px-6 sm:px-12 md:px-24 lg:px-40'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark mb-6'> How we can Help you? </h1>
                <p className='text-dark/60 text-xl max-w-2xl mx-auto'>Whether you're launching a new business or looking to elevate your existing brand. </p>
            </div>
            {/*  services data display*/}
            <div className=' grid grid-cols-1 md:grid-cols-2 gap-12'>
              { 
              services.map((service, index) => (
                 <div
                        key={index}
                     className="rounded-xl p-12 border border-family flex flex-col md:flex-row items-center gap-6 hover:scale-105 transition duration-300 cursor-pointer">
                 <div>
                       <service.icon className="w-10 h-10 text-family" />
                 </div>
                 <div>
                    <h1 className='text-xl text-darkmb-3'>{services.title}</h1>
                    <p className='text-dark/60'>{service.Description}</p>
                 </div>
                 </div>
            ))}
            </div>
        </div>

    </div>
  )
}
export default Services;