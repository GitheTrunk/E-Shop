import React from 'react'
import { BsFacebook, BsInstagram, BsTwitterX, BsLinkedin } from 'react-icons/bs'
const Header = () => {
    return (
        <div className='border-b bg-gray-100 hidden sm:block'>
            <div className='flex justify-between items-center px-10 py-3'>
                <div className="flex items-center space-x-4 text-gray-600">
                    <BsFacebook className="header_icons_wrapper hover:text-blue-600" />
                    <BsInstagram className="header_icons_wrapper hover:text-pink-500" />
                    <BsTwitterX className="header_icons_wrapper hover:text-black" />
                    <BsLinkedin className="header_icons_wrapper hover:text-blue-700" />
                </div>
                <div className="text-sm text-gray-600">Welcome to our E-Shop!</div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <label htmlFor="currency" className="sr-only">Select Currency</label>
                    <select
                        id="currency"
                        name="currency"
                        className="bg-transparent focus:outline-none"
                    >
                        <option value="USD">USD</option>
                        <option value="KHR">KHR</option>
                        <option value="EUR">EUR</option>
                    </select>

                    <label htmlFor="language" className="sr-only">Select Language</label>
                    <select
                        id="language"
                        name="language"
                        className="bg-transparent focus:outline-none"
                    >
                        <option value="en">English</option>
                        <option value="kh">Khmer</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default Header;