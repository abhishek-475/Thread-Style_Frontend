import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        
        <div>
          <img src={assets.logo} className='mb-5 w-32' alt="Thread & Style Logo" />

          <p className='w-full md:w-2/3 text-gray-600 leading-relaxed'>
            Thread & Style brings modern fashion and everyday comfort together. 
            Discover trendy collections, timeless essentials, and styles designed 
            to make you look confident wherever you go.
          </p>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>

          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>

          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+91 854784388</li>
            <li>contact@threadstyle.com</li>
          </ul>
        </div>

      </div>

      <div>
        <hr />

        <p className='py-5 text-sm text-center text-gray-500'>
          © 2025 Thread & Style. All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer