import React from "react";
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io5"; // ✅ updated
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-black text-white py-2">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Left: Social Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="hover:text-gray-400 transition-colors duration-200">
            <TbBrandMeta className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-400 transition-colors duration-200">
            <IoLogoInstagram className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-400 transition-colors duration-200">
            <RiTwitterXLine className="h-5 w-5" />
          </a>
        </div>

        {/* Center: Message */}
        <div className="text-sm text-center grow font-medium tracking-wide">
          <span>🌍 We ship worldwide</span>
        </div>

        {/* Right: Contact */}
        <div className="text-sm hidden md:block">
          <a href="tel:+254794494797" className="hover:text-gray-400 transition-colors duration-200">
            📞 +254 794 494 797
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
