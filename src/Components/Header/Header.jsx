import React, { useState } from "react";
import Header_logo from "./images/Header_logo.png";
import { IoSearch } from "react-icons/io5";
import LoginModal from "../LoginModal";
import { FaCartShopping } from "react-icons/fa6";
import { IoIosNotifications } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

function Header() {
  const [showModal, setShowModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 
        flex justify-between items-center sticky top-4 z-30 
        bg-white/50 backdrop-blur-md rounded-3xl"
      >
        {/* Logo */}
        <div className="flex items-center">
          <img className="w-[50px] h-[50px] mr-2" src={Header_logo} alt="Header_logo" />
          <h1 className="text-2xl font-extrabold text-black">MyCourse.io</h1>
        </div>

        {/* Desktop Section */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search */}
          <div className="flex items-center bg-gray-100 rounded-lg px-2 py-1">
            <form action="/search" className="flex items-center gap-2">
              <input
                type="search"
                name="productName"
                placeholder="Search for course"
                className="w-72 p-2 rounded-md focus:outline-none bg-transparent"
              />
              <button type="submit" className="text-gray-700 hover:text-black transition">
                <IoSearch size={22} />
              </button>
            </form>
          </div>

          {/* Cart + Notification */}
          <div className="text-gray-700 hover:text-black transition cursor-pointer">
            <FaCartShopping size={22} />
          </div>
          <div className="text-gray-700 hover:text-black transition cursor-pointer">
            <IoIosNotifications size={22} />
          </div>

          {/* Login Button */}
          <button
            onClick={() => setShowModal(true)}
            className="bg-teal-400 hover:bg-teal-500 text-white font-semibold px-5 py-2 rounded-lg transition cursor-pointer"
          >
            Login
          </button>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-3xl text-gray-700 hover:text-black transition"
        >
          {isMenuOpen ? <IoMdClose /> : <RxHamburgerMenu />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="md:hidden fixed top-[90px] left-0 w-full bg-white/90 backdrop-blur-md shadow-lg 
          flex flex-col items-center gap-4 py-6 rounded-b-3xl animate-slideDown z-20"
        >
          {/* Search */}
          <div className="flex items-center bg-gray-100 rounded-lg px-2 py-1 w-[90%]">
            <form action="/search" className="flex items-center w-full gap-2">
              <input
                type="search"
                name="productName"
                placeholder="Search for course"
                className="w-full p-2 rounded-md focus:outline-none bg-transparent"
              />
              <button type="submit" className="text-gray-700 hover:text-black transition">
                <IoSearch size={22} />
              </button>
            </form>
          </div>

          {/* Cart + Notification */}
          <div className="flex gap-6 text-gray-700 text-xl">
            <FaCartShopping className="cursor-pointer hover:text-black" />
            <IoIosNotifications className="cursor-pointer hover:text-black" />
          </div>

          {/* Login Button */}
          <button
            onClick={() => {
              setShowModal(true);
              setIsMenuOpen(false);
            }}
            className="bg-teal-400 hover:bg-teal-500 text-white font-semibold px-10 py-2 rounded-lg transition"
          >
            Login
          </button>
        </div>
      )}

      {/* MODAL */}
      {showModal && <LoginModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default Header;
