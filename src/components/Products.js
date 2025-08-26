import React from 'react'
import ProductCards from './ProductCards'

const productsData = [
    {
        img: "/jacket-1.jpg",
        title: "Jacket (Girls)",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 2.75,
        price: "20",
    },
    {
        img: "/jacket-2.jpg",
        title: "Jacket (Boys)s",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 4.0,
        price: "15",
    },
    {
        img: "/party-wear-1.jpg",
        title: "Party Wear",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 4.25,
        price: "30",
    },
    {
        img: "/sports-1.jpg",
        title: "Sports Wear",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 5.0,
        price: "60",
    },
    {
        img: "/shirt-1.jpg",
        title: "Shirt (Men)",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 3.5,
        price: "40",
    },
    {
        img: "/skirt-1.jpg",
        title: "Modern Skirt",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 4.5,
        price: "50",
    },
    {
        img: "/watch-2.jpg",
        title: "Wrist Watch",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 4.75,
        price: "25",
    },
    {
        img: "/watch-1.jpg",
        title: "Apple Watch",
        dsec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        rating: 3.0,
        price: "80",
    }

]
const Products = () => {
  return (
    <div className='w-full max-w-screen-xl mx-auto px-6 sm:px-4 lg:px-10 pt-4 sm:pt-6 lg:pt-10'>
        <div className="mb-6">
            <h3 className='font-bold text-2xl'>New Products</h3>
            <div className='p-16 space-x-1 items-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4'>
                {productsData.map((items, index) => {
                    return (
                        <ProductCards
                            key={index}
                            img={items.img}
                            title={items.title}
                            dsec={items.dsec}
                            rating={items.rating}
                            price={items.price}
                        />
                    );
                })}
            </div>
        </div>
    </div>
  )
}

export default Products