import React from "react";
import contactImage from "../assets/contact.png";

import {FaMapMarkerAlt,FaPhoneAlt,FaEnvelope,FaClock,} from "react-icons/fa";

const Contact = () => {
  return (
    <section className=" scroll-mt-23 py-4 bg-[#faf7f2]" id="contact">

      <div className="text-center mb-12">
        <p className="text-amber-700 tracking-widest font-medium">
          CONTACT US
        </p>

        <h2 className="text-5xl font-serif font-bold mt-2">
          Get In Touch
        </h2>

        <p className="text-gray-500 mt-3">
          Have questions or need help? We're here for you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-8">

        <div className="bg-white p-6 rounded-2xl shadow">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#916F53]"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#916F53]"
            />

          </div>

          <textarea
            rows="7"
            placeholder="Your Message"
            className="w-full border rounded-lg p-3 mt-4 outline-none focus:ring-2 focus:ring-[#916F53]"
          ></textarea>

          <button className="w-full bg-[#916F53] hover:bg-[#7c5f46] text-white py-3 rounded-lg mt-4 transition">
            Send Message
          </button>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow space-y-8">

          <div className="flex gap-4">

            <div className="w-12 h-12 rounded-full bg-[#f7e8d8] flex items-center justify-center">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3 className="font-bold">Address</h3>
              <p className="text-gray-500">
                123 Furniture Street,
                <br />
                Decor City, DC 12345
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <div className="w-12 h-12 rounded-full bg-[#f7e8d8] flex items-center justify-center">
              <FaPhoneAlt />
            </div>

            <div>
              <h3 className="font-bold">Phone</h3>
              <p className="text-gray-500">
                +91 98765 43210
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <div className="w-12 h-12 rounded-full bg-[#f7e8d8] flex items-center justify-center">
              <FaEnvelope />
            </div>

            <div>
              <h3 className="font-bold">Email</h3>
              <p className="text-gray-500">
                info@craftify.com
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <div className="w-12 h-12 rounded-full bg-[#f7e8d8] flex items-center justify-center">
              <FaClock />
            </div>

            <div>
              <h3 className="font-bold">
                Working Hours
              </h3>

              <p className="text-gray-500">
                Mon - Sat
                <br />
                9:00 AM - 8:00 PM
              </p>
            </div>

          </div>

        </div>

        <div>

          <img src={contactImage} alt="contact" className="rounded-2xl w-full h-100 object-cover"/>

        </div>

      </div>

    </section>
  );
};

export default Contact;