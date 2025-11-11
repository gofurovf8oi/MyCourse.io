import React from "react";
import Navbar_img from "./images/Navbar_img.png";

function Navbar() {
  return (
    <div
      className="relative w-full h-screen flex flex-col items-center justify-center text-center mt-5"
      style={{
        backgroundImage: `url(${Navbar_img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
        {/* Qorong'i overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Matn qismi */}
      <div className="relative z-10 px-6 text-white mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Learn something new everyday.
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
          Become professionals and ready to join the world.
        </h2>
      </div>

      {/* Qidiruv paneli */}
      <div className="absolute -bottom-12 bg-white rounded-2xl p-4 sm:p-6 md:p-8 w-[80%] max-w-5xl z-20 mx-auto left-1/2 -translate-x-1/2">
  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-5 text-center sm:text-left">
    What do you want to learn?
  </h3>

  <div className="flex flex-col md:flex-row gap-3 md:gap-4">
    <input
      type="text"
      placeholder="Find courses, skills, software, etc"
      className="flex-1 border border-gray-300 rounded-lg p-3 md:p-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
    />
    <input
      type="text"
      placeholder="Categories"
      className="flex-1 border border-gray-300 rounded-lg p-3 md:p-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
    />
    <input
      type="text"
      placeholder="Topic"
      className="flex-1 border border-gray-300 rounded-lg p-3 md:p-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
    />
    <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 md:px-8 py-3 rounded-lg transition w-full md:w-auto cursor-pointer">
      Search
    </button>
  </div>
</div>


    </div>
  );
}

export default Navbar;
