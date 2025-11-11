import React from "react";
import Sidaber_img1 from "./images/Sidaber_img1.png";
import Sidaber_img2 from "./images/Sidaber_img2.png";
import Sidaber_img3 from "./images/Sidaber_img3.png";
import Sidaber_img4 from "./images/Sidaber_img4.png";
import Sidaber_img5 from "./images/Sidaber_img5.png";
import { FaRegUser } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";

function Sidaber() {
  return (
    <div className="max-w-[1440px] mx-auto mt-32 px-4 sm:px-6 lg:px-10">
      {/* TITLE */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 text-center">
        Browse Our Top Courses
      </h1>

      {/* CATEGORIES */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-5 pt-5">
        <h2 className="text-gray-700 relative group px-3 py-2 rounded-lg font-medium tracking-wide transition-all duration-300 hover:text-blue-600 whitespace-nowrap">
          Design
          <span className="absolute left-1/2 bottom-0 w-full h-0.5 bg-blue-500 -translate-x-1/2 scale-x-0 transform transition-transform duration-300 group-hover:scale-x-100"></span>
        </h2>
        <h2 className="text-gray-700 relative group px-3 py-2 rounded-lg font-medium tracking-wide transition-all duration-300 hover:text-blue-600 whitespace-nowrap">
          Developer
          <span className="absolute left-1/2 bottom-0 w-full h-0.5 bg-blue-500 -translate-x-1/2 scale-x-0 transform transition-transform duration-300 group-hover:scale-x-100"></span>
        </h2>
        <h2 className="text-gray-700 relative group px-3 py-2 rounded-lg font-medium tracking-wide transition-all duration-300 hover:text-blue-600 whitespace-nowrap">
          Business
          <span className="absolute left-1/2 bottom-0 w-full h-0.5 bg-blue-500 -translate-x-1/2 scale-x-0 transform transition-transform duration-300 group-hover:scale-x-100"></span>
        </h2>
        <h2 className="text-gray-700 relative group px-3 py-2 rounded-lg font-medium tracking-wide transition-all duration-300 hover:text-blue-600 whitespace-nowrap">
          Marketing
          <span className="absolute left-1/2 bottom-0 w-full h-0.5 bg-blue-500 -translate-x-1/2 scale-x-0 transform transition-transform duration-300 group-hover:scale-x-100"></span>
        </h2>
        <h2 className="text-gray-700 relative group px-3 py-2 rounded-lg font-medium tracking-wide transition-all duration-300 hover:text-blue-600 whitespace-nowrap">
          Photography
          <span className="absolute left-1/2 bottom-0 w-full h-0.5 bg-blue-500 -translate-x-1/2 scale-x-0 transform transition-transform duration-300 group-hover:scale-x-100"></span>
        </h2>
      </div>

      {/* COURSE CARDS */}
      <div className="flex flex-wrap justify-center gap-6 mt-10">
        {/* CARD 1 */}
        <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
          <div className="relative">
            <img
              className="w-full h-[170px] object-cover rounded-2xl"
              src={Sidaber_img1}
              alt="Sidaber_img1"
            />
            <span className="flex absolute gap-2 top-3 left-3 flex-wrap">
              <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                Best Seller
              </h2>
              <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                20% OFF
              </h2>
            </span>
          </div>

          <div className="mt-3 space-y-1">
            <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug">
              Adobe Illustrator Scratch Course
            </h3>
            <span className="flex gap-1 items-center">
              <FaRegUser size={12} className="text-gray-500" />
              <h4 className="text-xs text-green-500">Kitani Studio</h4>
            </span>
            <span className="text-yellow-500 text-[14px] flex items-center gap-0.5">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStarHalfStroke />
              <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p>
            </span>
            <span className="flex gap-3 items-center">
              <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">
                $24.92
              </p>
              <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">
                $32.90
              </p>
            </span>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
          <div className="relative">
            <img
              className="w-full h-[170px] object-cover rounded-2xl"
              src={Sidaber_img2}
              alt="Sidaber_img2"
            />
            <span className="flex absolute gap-2 top-3 left-3 flex-wrap">
              <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                Best Seller
              </h2>
              <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                20% OFF
              </h2>
            </span>
          </div>

          <div className="mt-3 space-y-1">
            <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug">
              Web Development Bootcamp
            </h3>
            <span className="flex gap-1 items-center">
              <FaRegUser size={12} className="text-gray-500" />
              <h4 className="text-xs text-green-500">John Design</h4>
            </span>
            <span className="text-yellow-500 text-[14px] flex items-center gap-0.5">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStarHalfStroke />
              <p className="text-[13px] text-gray-600 ml-1">(2.3K)</p>
            </span>
            <span className="flex gap-3 items-center">
              <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">
                $19.99
              </p>
              <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">
                $29.90
              </p>
            </span>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
          <div className="relative">
            <img
              className="w-full h-[170px] object-cover rounded-2xl"
              src={Sidaber_img3}
              alt="Sidaber_img3"
            />
            <span className="flex absolute gap-2 top-3 left-3 flex-wrap">
              <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                Best Seller
              </h2>
              <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                20% OFF
              </h2>
            </span>
          </div>

          <div className="mt-3 space-y-1">
            <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug">
              Business Strategy Masterclass
            </h3>
            <span className="flex gap-1 items-center">
              <FaRegUser size={12} className="text-gray-500" />
              <h4 className="text-xs text-green-500">Mary Studio</h4>
            </span>
            <span className="text-yellow-500 text-[14px] flex items-center gap-0.5">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStarHalfStroke />
              <p className="text-[13px] text-gray-600 ml-1">(800)</p>
            </span>
            <span className="flex gap-3 items-center">
              <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">
                $29.90
              </p>
              <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">
                $42.50
              </p>
            </span>
          </div>
        </div>

        {/* CARD 4 */}
        <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
          <div className="relative">
            <img
              className="w-full h-[170px] object-cover rounded-2xl"
              src={Sidaber_img4}
              alt="Sidaber_img4"
            />
            <span className="flex absolute gap-2 top-3 left-3 flex-wrap">
              <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                Best Seller
              </h2>
              <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl">
                20% OFF
              </h2>
            </span>
          </div>

          <div className="mt-3 space-y-1">
            <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug">
              Digital Marketing Course
            </h3>
            <span className="flex gap-1 items-center">
              <FaRegUser size={12} className="text-gray-500" />
              <h4 className="text-xs text-green-500">Kitani Studio</h4>
            </span>
            <span className="text-yellow-500 text-[14px] flex items-center gap-0.5">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStarHalfStroke />
              <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p>
            </span>
            <span className="flex gap-3 items-center">
              <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">
                $24.92
              </p>
              <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">
                $32.90
              </p>
            </span>
          </div>
        </div>
      </div>

      {/* JOIN SECTION */}
      <div className="flex flex-col lg:flex-row justify-between items-center bg-[#21001a] rounded-2xl mt-14 overflow-hidden">
        <div className="space-y-4 p-10 ">
          <h5 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold">
            Join Klevr now to get 35% off
          </h5>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl">
            With our responsive themes and mobile and desktop apps, enjoy a
            seamless experience on any device so will your blog the best
            visitors
          </p>
          <button className="bg-teal-400 hover:bg-teal-500 text-white font-semibold px-6 py-2.5 rounded-lg transition cursor-pointer">
            Join Klevr
          </button>
        </div>

        <div className="w-full lg:w-[480px] flex justify-center lg:justify-end">
          <img
            className="w-full h-auto object-cover"
            src={Sidaber_img5}
            alt="Join Klevr"
          />
        </div>
      </div>
    </div>
  );
}

export default Sidaber;
