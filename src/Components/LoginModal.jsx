import React from "react";
import { IoMailOutline, IoLockClosedOutline } from "react-icons/io5";
import { FaFacebook, FaApple, FaGoogle } from "react-icons/fa";
import Header_logo from "./Header/images/Header_logo.png";

const LoginModal = ({ onClose }) => {
  return (
    // 🔥 fixed ishlatamiz, sticky emas
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-md p-6 relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl cursor-pointer"
        >
          &times;
        </button>

        {/* Logo */}
        <div className="flex items-center mb-4">
          <img src={Header_logo} alt="" className="w-10 h-10" />
          <h1 className="text-xl font-extrabold ml-2 text-gray-800">MyCourse.io</h1>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-6">
          Join us and get more benefits. We promise to keep your data safely.
        </p>

        {/* Email Input */}
        <div className="relative mb-3">
          <IoMailOutline className="absolute left-3 top-3 text-gray-400 text-lg" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none"
          />
        </div>

        {/* Password Input */}
        <div className="relative mb-5">
          <IoLockClosedOutline className="absolute left-3 top-3 text-gray-400 text-lg" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none"
          />
        </div>

        {/* Login Button */}
        <button className="w-full bg-teal-400 hover:bg-teal-500 text-white font-semibold py-2 rounded-lg mb-4 transition cursor-pointer">
          Login
        </button>

        {/* Divider */}
        <div className="text-center text-gray-400 text-sm mb-4">or you can</div>

        {/* Social Buttons */}
        <div className="flex flex-col gap-3">
          <button className="flex items-center justify-center gap-2 bg-[#1877F2] text-white py-2 rounded-lg hover:bg-[#166fe5] transition cursor-pointer">
            <FaFacebook /> Continue with Facebook
          </button>
          <button className="flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition cursor-pointer">
            <FaApple /> Continue with Apple
          </button>
          <button className="flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-50 transition cursor-pointer">
            <FaGoogle className="text-red-500" /> Continue with Google
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Need an Account?{" "}
          <a href="#" className="text-teal-500 font-medium hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
