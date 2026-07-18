import React from "react";
import { FaFacebook,FaInstagramSquare, FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-[#1f1f1f] text-white pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10">

        <div>
          <h2 className="text-2xl font-bold mb-4">Craftify</h2>

          <p className="text-gray-400 text-sm leading-7">
            Craftify brings style, comfort, and quality together to
            design spaces you'll love.
          </p>

          <div className="flex gap-3 mt-6">
            <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#a67c52] cursor-pointer">
              <FaFacebook size={16} />
            </div>

            <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#a67c52] cursor-pointer">
              <FaInstagramSquare size={16} />
            </div>

            <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#a67c52] cursor-pointer">
              <FaTwitter size={16} />
            </div>

            <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#a67c52] cursor-pointer">
              <FaLinkedin size={16} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Shop</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li>All Products</li>
            <li>Living Room</li>
            <li>Bedroom</li>
            <li>Dining Room</li>
            <li>Decor</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Support</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Help Center</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Shipping Policy</li>
            <li>Return Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Newsletter</h3>

          <p className="text-gray-400 text-sm mb-4">
            Subscribe to our newsletter for updates and offers.
          </p>

          <div className="flex overflow-hidden rounded-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 text-sm bg-[#2b2b2b] outline-none"
            />

            <button className="bg-[#a67c52] px-4 flex items-center justify-center hover:bg-[#8d6545]">
              <IoMdSend  size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-10 pt-6">
        <p className="text-center text-sm text-gray-400">
          © 2026 Craftify. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;