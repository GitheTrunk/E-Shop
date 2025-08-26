import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-8 mt-10 hidden sm:block">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8 px-4">
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-2">E-Shop</h3>
          <p className="text-gray-400 text-sm">Your one-stop shop for fashion and beauty.</p>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-gray-300 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Shop</a></li>
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold mb-2">Contact</h4>
          <p className="text-gray-400 text-sm">Email: support@eshop.com</p>
          <p className="text-gray-400 text-sm">Phone: +1 234 567 890</p>
          <p className="text-gray-400 text-sm">Address: 123 Fashion Ave, NY</p>
        </div>
      </div>
      <div className="text-center text-gray-500 text-xs mt-8">&copy; {new Date().getFullYear()} E-Shop. All rights reserved.</div>
    </footer>
  );
}

export default Footer