import React from 'react'
import Image from 'next/image'
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { FaStarHalfAlt } from 'react-icons/fa';

const ProductCards = ({ img, title, rating, price }) => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(<AiFillStar key={i} className="text-yellow-500 inline-block" />);
      } else if (i < 0.5 + Math.floor(rating)) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-500 inline-block" />);
      } else {
        stars.push(<AiOutlineStar key={i} className="text-gray-300 inline-block" />);
      }
    }
    return stars; 
  };

  return (
    <div className=" itmes-center px-4 border border-gray-200 rounded-lg shadow-sm max-w-[200px] sm:place-items-start grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-20 hover:shadow-md transition-shadow duration-300 cursor-pointer">
      <div className="mb-3">
        {img ? (
          <Image
            src={img}
            alt={title}
            width={200}
            height={200}
            className="rounded-lg object-cover"
          />
        ) : null}
      </div>
      <div className='space-y-1 py-2'>
        <h4 className="text-gray-600 font-semibold text-lg mb-2">{title}</h4>
        <div className="flex items-center mb-2">{renderStars(rating)}</div>
        <div className="text-xl font-bold text-gray-800">${price}</div>
      </div>
    </div>
  );
};

export default ProductCards;
