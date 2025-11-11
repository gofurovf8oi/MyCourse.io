import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Header_logo from "../Header/images/Header_logo.png"
function Footer() {
  return (
    
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-[#1B1B1B] text-gray-300 p-10">

         
        {/* Yuqori qism */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8 mb-8">
          {/* Logo */}
        <div className="flex items-center">
                <img className="w-[50px] h-[50px] mr-2" src={Header_logo} alt="Header_logo" />
                <h1 className="text-xl font-extrabold text-white">MyCourse.io</h1>
              </div>

          {/* 1-ustun */}
          <div>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Web Programming</li>
              <li className="hover:text-white cursor-pointer">Mobile Programming</li>
              <li className="hover:text-white cursor-pointer">Java Beginner</li>
              <li className="hover:text-white cursor-pointer">PHP Beginner</li>
            </ul>
          </div>

          {/* 2-ustun */}
          <div>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Adobe Illustrator</li>
              <li className="hover:text-white cursor-pointer">Adobe Photoshop</li>
              <li className="hover:text-white cursor-pointer">Design Logo</li>
            </ul>
          </div>

          {/* 3-ustun */}
          <div>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Writing Course</li>
              <li className="hover:text-white cursor-pointer">Photography</li>
              <li className="hover:text-white cursor-pointer">Video Making</li>
            </ul>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-700 pt-5">
          <p className="text-sm text-gray-400">
            © MyCourse.io 2024, All Rights Reserved
          </p>
          <div className="flex gap-4 mt-3 sm:mt-0">
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaFacebookF className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
