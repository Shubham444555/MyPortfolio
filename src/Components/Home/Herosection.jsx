"use client";
import React from "react";
import { ColourfulText } from "../Ui/colorful-text";
import { FlipWords } from "../ui/flip-words";
import Image from "next/image";
import myImage from '../../../public/shubham.jpg'

//Herosection

function Herosection() {

  const id = "contact"

  const scrollWithDelay = (id) => {
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };
  const words = ["Frontend Developer", "Ui/Ux Designer", "Student"];
  return (
    <div>
      <section id="home" className="min-h-screen">
        <div
          className="h-screen w-full bg-[#031727] flex justify-center items-center gap-30"
        >
          <div className="text-white">
            <div className="text-2xl font-bold" data-aos="fade-up" data-aos-delay="100">
              Hello It's Me
            </div>
            <ColourfulText
              className="text-6xl font-bold mt-2"
              text="Shubham Khanal"
              data-aos="fade-up"
              data-aos-delay="100"
            />
            <div
              className="text-3xl font-semibold mt-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              And I am a<FlipWords words={words} />
            </div>
            <div className="w-100 mt-5 tracking-wider" data-aos="fade-up" data-aos-delay="100">
              I'm a web developer and UI/UX designer passionate about creating
              digital experiences that are both visually stunning and highly
              functional. I combine clean, efficient code with thoughtful design
              to build websites and apps that users love.
            </div>
            <button
              className="mt-8 bg-blue-400 shadow-[0_0_30px_#23CEFA,0_0_20px_#23CEFA,0_0_20px_#23CEFA] font-bold px-5 py-2 rounded-xl text-white
                       transition-shadow duration-300 cursor-pointer"
              data-aos="zoom-in"
              data-aos-delay="500"
              onClick={() => scrollWithDelay(id)}
            >
              Hire Me
            </button>
          </div>

          <Image
            src={myImage}
            className="h-90 w-70 object-cover rounded-3xl"
            alt="MyImage"
            data-aos="fade-left"
            data-aos-delay="300"
          />
        </div>
      </section>
    </div>
  );
}

export default Herosection;
