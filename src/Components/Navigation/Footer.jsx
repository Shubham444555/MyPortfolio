import React from "react";
import { FaFacebook, FaGithub, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";



function Footer() {
  return (
    <div>
      <div className="h-100 w-full bg-[#040918]">
        <div className="flex flex-col items-center">
          <div className="text-5xl text-white font-semibold mt-15">
            Let's work Together!
          </div>
          <div className="flex mt-15 gap-90">
            <div className="flex flex-col items-center">
              <FiPhoneCall className="text-blue-400 text-4xl" />
              <div className="text-white opacity-70 mt-2">+977 9867120304</div>
            </div>
            <div className="flex flex-col items-center">
              <FiMail className="text-blue-400 text-4xl" />
              <div className="text-white opacity-70 mt-2">shubhamkhana172@gmail.com</div>
            </div>
            <div className="flex flex-col items-center">
              <FiMapPin className="text-blue-400 text-4xl" />
              <div className="text-white opacity-70 mt-2">Butwal-09, Milanchok</div>
            </div>
          </div>
          <div>
            <div className="flex gap-10 mt-10 justify-center">
              <FaGithub className="text-3xl text-white cursor-pointer"/>
            <FaWhatsapp className="text-3xl text-white cursor-pointer"/>
            <FaFacebook className="text-3xl text-white cursor-pointer"/>
            </div>
            <div className="text-white opacity-70 text-sm mt-10">Copyright | 2025 | This Website Is Made By Shubham Khanal</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
