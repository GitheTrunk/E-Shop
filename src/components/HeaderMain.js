import React from 'react'
import { BsSearch } from 'react-icons/bs'
import { BiUser } from 'react-icons/bi'
import { HiOutlineShoppingBag } from 'react-icons/hi'
import { FiHeart } from 'react-icons/fi'

const HeaderMain = () => {
  return (
    <div className="border-b bg-gray-100 py-6 px-6 sm:px-10 flex flex-col sm:flex-row justify-between items-center">
      <div className="font-bold text-4xl text-black text-center sm:text-left mb-4 sm:mb-0">
        Sick
      </div>
      {/* Search Bar */}
      <div className="w-full sm:w-1/2 flex items-center border rounded overflow-hidden">
        <input
          type="text"
          placeholder="Enter name..."
          className="flex-grow p-2 outline-none"
        />
        <button className="p-2 hover:bg-gray-300">
          <BsSearch className="icons_size"/>
        </button>
      </div>

      <div className="hidden sm:flex items-center space-x-5 mt-4 sm:mt-0">
        <button className="header_icons_wrapper">
          <BiUser className="icons_size"/>
        </button>
        <div className='relative'>
          <button className="header_icons_wrapper relative">
            <FiHeart className="icons_size"/>
            <span className="span_badge">0</span>
          </button>
        </div>
        <div className='relative'>
          <button className="header_icons_wrapper relative">
            <HiOutlineShoppingBag className="icons_size"/>
            <span className="span_badge">0</span>
          </button>
        </div>
      </div>
    </div>

  )
}

export default HeaderMain