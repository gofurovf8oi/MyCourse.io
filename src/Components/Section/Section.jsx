import React from 'react'
import Section_img1 from "./images/Section_img1.png"
import Section_img2 from "./images/Section_img2.png"
import Section_img3 from "./images/Section_img3.png"
import Section_img4 from "./images/Section_img4.png"
import Section_img5 from "./images/Section_img5.png"
import Section_img6 from "./images/Section_img6.png"
import Section_img7 from "./images/Section_img7.png"
import Section_img8 from "./images/Section_img8.png"
import Section_img9 from "./images/Section_img9.png"
import { FaRegUser } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";

function Section() {
  return (
    <div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-20'>
      <h1 className='text-2xl font-bold text-center'>
        Trending Courses
      </h1>
      <div className="flex flex-col lg:flex-row gap-8 mt-10">
  {/* Chap tomondagi katta rasm */}
  <div className="relative w-full lg:w-[590px] h-[630px]">
    <img
      className="w-full h-full object-cover rounded-4xl"
      src={Section_img1}
      alt="Section_img1"
    />

    {/* faqat usti qorayadi */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-4xl"></div>

    {/* yozuv */}
    <div className="absolute bottom-10 left-6">
      <h2 className="text-white text-xl font-normal">Ana Kursova</h2>
      <h3 className="text-white text-4xl font-medium leading-snug">
        Masterclass in Design Thinking, Innovation & Creativity
      </h3>
    </div>
  </div>

  {/* O'ng tomondagi 4ta kurs kartalari */}
  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
    {/* Karta 1 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img2}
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>

    {/* Karta 2 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img3}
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>

    {/* Karta 3 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img4}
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>

    {/* Karta 4 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img5}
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>
  </div>
</div>

<div>
  <h5 className='text-2xl font-bold text-center mt-20'>
    Upcoming Webinar 
  </h5>
  <div className="  mt-10 gap-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
    {/* Karta 1 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img6}
          alt="Sidaber_img6"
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>

    {/* Karta 2 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img7}
          alt="Sidaber_img7"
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>

    {/* Karta 3 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img8}
          alt="Sidaber_img8"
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>

    {/* Karta 4 */}
    <div className="relative bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
      <div className="relative">
        <img
          className="w-full h-[170px] object-cover rounded-2xl"
          src={Section_img9}
          alt="Sidaber_img9"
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
          <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold">$24.92</p>
          <p className="text-[15px] sm:text-[16px] text-gray-500 line-through">$32.90</p>
        </span>
      </div>
    </div>
  </div>
</div>
     
<div className='w-full h-[170px] bg-[#FFEC8A] items-center justify-center flex flex-col mt-20'>
<h5 className='text-2xl text-center flex justify-center font-bold'>
  Get personal learning recommendations based on your needs
</h5>
<button className='text-xl text-[#1B1B1B99] border-2 border-[#1B1B1B99] px-6 py-2 rounded-full mt-4 mx-auto flex items-center justify-center font-semibold hover:bg-[#1B1B1B99] hover:text-white transition'>
  Get Started
</button>
</div>


    </div>
  )
}

export default Section
