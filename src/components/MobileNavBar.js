import React from 'react'
import { FiHeart } from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { IoMenuOutline } from 'react-icons/io5';
import { AiOutlineHome, AiFillAppstore } from 'react-icons/ai';

const MobileNavBar = () => {
    return (
        <div className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white">
            <div className="flex justify-around items-center py-3 text-gray-700 text-2xl">

                <button className="flex flex-col items-center">
                    <IoMenuOutline />
                </button>

                <button className="relative flex flex-col items-center">
                    <HiOutlineShoppingBag />
                    <span className="span_badge">
                        0
                    </span>
                </button>

                <button className="flex flex-col items-center">
                    <AiOutlineHome />
                </button>

                <button className="relative flex flex-col items-center">
                    <FiHeart />
                    <span className='span_badge'>0</span>
                </button>

                <button>
                    <AiFillAppstore />
                </button>

            </div>
        </div>
    )
}

export default MobileNavBar