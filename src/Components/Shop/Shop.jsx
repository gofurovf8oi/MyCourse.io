import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaStar, FaRegStarHalfStroke, FaRegUser } from "react-icons/fa6";
import Shop_img1 from "./images/Shop_img1.png";
import Shop_img2 from "./images/Shop_img2.png";
import Shop_img3 from "./images/Shop_img3.png";
import Shop_img4 from "./images/Shop_img4.png" 
import Shop_img5 from "./images/Shop_img5.png"  
import Shop_img6 from "./images/Shop_img6.png" 
import Shop_img7 from "./images/Shop_img7.png" 
import Shop_img8 from "./images/Shop_img8.png" 
import Shop_img9 from "./images/Shop_img9.png" 
import Shop_img10 from "./images/Shop_img10.png" 
import Shop_img11 from "./images/Shop_img11.png" 
import Shop_img12 from "./images/Shop_img12.png"
import Sidaber_img5  from "../Sidaber/images/Sidaber_img5.png";
import { useNavigate } from "react-router-dom";
  import { HiArrowLongLeft } from "react-icons/hi2";
  import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Header_logo from "../Header/images/Header_logo.png"
function Shop() {
  const [showFilter, setShowFilter] = useState(true);
  const [openCategory, setOpenCategory] = useState(true);
  const [openRating, setOpenRating] = useState(true);
  const [openDuration, setOpenDuration] = useState(false);
  const [openLevel, setOpenLevel] = useState(false);
 
 const navigate = useNavigate();
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
      {/* HEADER */}
      <div className="flex space-x-10">
  <HiArrowLongLeft onClick={() => navigate(-1)} size={44} className="cursor-pointer"/>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
        Showing 2,312 results of <span className="text-green-600">UI Design</span>
      </h2>
      </div>
     

      <div className="flex flex-col lg:flex-row gap-8">
        {/* === FILTER PANEL === */}
        <div className="w-full lg:w-[280px] bg-gray-50 rounded-2xl shadow-sm p-5">
          {/* FILTER HEADER */}
          <div
            className="flex justify-between items-center cursor-pointer mb-4"
            onClick={() => setShowFilter(!showFilter)}
          >
            <h3 className="text-lg font-semibold text-gray-800">Filter</h3>
            {showFilter ? (
              <FaChevronUp className="text-gray-500" />
            ) : (
              <FaChevronDown className="text-gray-500" />
            )}
          </div>

          {/* FILTER CONTENT */}
          {showFilter && (
            <div className="space-y-5 transition-all duration-300 ease-in-out">
              {/* CATEGORY */}
              <div className="border-b border-gray-200 pb-3">
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => setOpenCategory(!openCategory)}
                >
                  <h4 className="font-semibold text-gray-800">Category</h4>
                  {openCategory ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </div>
                {openCategory && (
                  <div className="mt-3 space-y-2 text-gray-700">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>UI/UX Design</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>Web Design</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>Mobile Design</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>Graphic Design</span>
                    </label>
                  </div>
                )}
              </div>

              {/* RATING */}
              <div className="border-b border-gray-200 pb-3">
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => setOpenRating(!openRating)}
                >
                  <h4 className="font-semibold text-gray-800">Rating</h4>
                  {openRating ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </div>
                {openRating && (
                  <div className="mt-3 space-y-2 text-gray-700">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <div className="flex text-yellow-500">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <div className="flex text-yellow-500">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <div className="flex text-yellow-500">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                    </label>
                  </div>
                )}
              </div>

              {/* DURATION */}
              <div className="border-b border-gray-200 pb-3">
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => setOpenDuration(!openDuration)}
                >
                  <h4 className="font-semibold text-gray-800">Duration</h4>
                  {openDuration ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </div>
                {openDuration && (
                  <div className="mt-3 space-y-2 text-gray-700">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>0–5 hours</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>5–10 hours</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>10–20 hours</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>20+ hours</span>
                    </label>
                  </div>
                )}
              </div>

              {/* LEVEL */}
              <div>
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => setOpenLevel(!openLevel)}
                >
                  <h4 className="font-semibold text-gray-800">Level</h4>
                  {openLevel ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </div>
                {openLevel && (
                  <div className="mt-3 space-y-2 text-gray-700">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>Beginner</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>Intermediate</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-green-600 w-4 h-4" />
                      <span>Expert</span>
                    </label>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* === COURSES === */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> 
            <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img1} alt="Shop_img1" />
             <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> 
                <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> 
                </span> 
                </div> 
                <div className="mt-3 space-y-1"> 
                    <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div>
         <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img2} alt="Shop_img2" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
         
         <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img3} alt="Shop_img3" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div>
         
          <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img4} alt="Shop_img4" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div>
          
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img5} alt="Shop_img5" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition">
             <div className="relative"> 
                <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img6} alt="Shop_img6" /> 
                <span className="flex absolute gap-2 top-3 left-3 flex-wrap">
                     <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2>
                      <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2>
                       </span> 
                       </div> 
                       <div className="mt-3 space-y-1"> 
                     <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> 
                        <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img7} alt="Shop_img7" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img8} alt="Shop_img8" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img9} alt="Shop_img9" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img10} alt="Shop_img10" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img11} alt="Shop_img11" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div> 
           
           <div className="relative w-full sm:w-[48%] md:w-[315px] bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition"> <div className="relative"> <img className="w-full h-[170px] object-cover rounded-2xl" src={Shop_img12} alt="Shop_img12" /> <span className="flex absolute gap-2 top-3 left-3 flex-wrap"> <h2 className="bg-green-400 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> Best Seller </h2> <h2 className="bg-purple-700 px-2 py-0.5 text-xs sm:text-sm font-extrabold text-white rounded-2xl"> 20% OFF </h2> </span> </div> <div className="mt-3 space-y-1"> <h3 className="text-[15px] sm:text-[16px] text-gray-950 font-semibold leading-snug"> Adobe Illustrator Scratch Course </h3> <span className="flex gap-1 items-center"> <FaRegUser size={12} className="text-gray-500" /> <h4 className="text-xs text-green-500">Kitani Studio</h4> </span> <span className="text-yellow-500 text-[14px] flex items-center gap-0.5"> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStarHalfStroke /> <p className="text-[13px] text-gray-600 ml-1">(1.2K)</p> </span> <span className="flex gap-3 items-center"> <p className="text-[15px] sm:text-[16px] text-gray-900 font-bold"> $24.92 </p> <p className="text-[15px] sm:text-[16px] text-gray-500 line-through"> $32.90 </p> </span> </div> </div>
        </div>
      </div>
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

export default Shop;
