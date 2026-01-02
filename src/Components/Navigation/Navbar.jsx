"use client";

import React from "react";
import AuroraText from "../Ui/AuroraText";

function Navbar() {
  const navItems = [
    { title: "Home", id: "home" },
    { title: "About", id: "about" },
    { title: "Skills", id: "skills" },
    { title: "Projects", id: "projects" },
    { title: "Contact", id: "contact" },
  ];

  const scrollWithDelay = (id) => {
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <div>
      <div className="h-18 w-full bg-[#040918] flex items-center">
        <AuroraText className="text-2xl font-bold ml-25">Portfolio</AuroraText>

        <div className="flex items-center gap-15 justify-center h-14 w-full">
          {navItems.map((val, i) => (
            <div key={i}>
              <div
                className="text-white cursor-pointer hover:text-[#23CEFA] transition-colors duration-300"
                onClick={() => scrollWithDelay(val.id)}
              >
                {val.title}
              </div>
            </div>
          ))}
        </div>
        <button
          className="mr-25 py-1 bg-blue-400 font-bold rounded-2xl text-white
             transition-shadow duration-300 cursor-pointer
             hover:shadow-[0_0_30px_#23CEFA,0_0_20px_#23CEFA,0_0_20px_#23CEFA] w-30"
             onClick={() => window.open("/Web.pdf" , "_blank")}
        >
          My CV
        </button>
      </div>
    </div>
  );
}

export default Navbar;
