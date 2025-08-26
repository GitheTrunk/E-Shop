import React from 'react'
import Image from 'next/image'

const Testimonails = () => {
  return (
    <div className="w-full max-w-screen-xl mx-auto px-6 sm:px-4 lg:px-10 pt-4 sm:pt-6 lg:pt-10">
      <div className="font-bold text-2xl mb-6">Testimonials</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="border border-gray-200 rounded-lg shadow-sm p-6 flex flex-col items-center text-center space-y-4">
            <Image
              src="/user.jpg"
              alt="Owner"
              width={100}
              height={100}
              className="rounded-full"
            />
            <h2 className="font-semibold text-lg">Owner Name</h2>
            <p className="text-gray-500">The CTO</p>
            <Image src="/quotes.svg" alt="Quote" width={30} height={30} />
            <p className="text-gray-600 text-center mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              voluptatum. Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Quisquam, voluptatum.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg shadow-sm p-6 flex flex-col items-center text-center space-y-4">
            <Image
              src="/user.jpg"
              alt="Customer"
              width={100}
              height={100}
              className="rounded-full"
            />
            <h2 className="font-semibold text-lg">Jane Doe</h2>
            <p className="text-gray-500">Happy Customer</p>
            <Image src="/quotes.svg" alt="Quote" width={30} height={30} />
            <p className="text-gray-600 text-center mt-4">
              "I absolutely love this store! The quality is amazing and the service
              was top-notch."
            </p>
          </div>
        </div>

        <div className="relative border border-gray-200 rounded-lg shadow-md p-8 flex flex-col items-center text-center justify-center bg-gradient-to-r from-blue-50 to-blue-100 overflow-hidden">
          <Image src= "/cta-banner.jpg" alt="CTA Banner" width={400} height={300} className="absolute inset-0 w-full h-full object-cover opacity-20" priority></Image>
          <span className="bg-red-500 text-white px-3 py-1 text-sm rounded-full mb-4">
            25% Discount
          </span>
          <h2 className="text-2xl font-bold mb-2">Summer Collection</h2>
          <p className="text-gray-600 mb-4">Starting @ $20</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Shop Now
          </button>
        </div>
      </div>
    </div>


  )
}

export default Testimonails