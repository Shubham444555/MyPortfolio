"use client";
import React from "react";
import { SiReact, SiJavascript } from "react-icons/si";
import { CgWebsite } from "react-icons/cg";
import { FaGithub } from "react-icons/fa";
import { SiAdobephotoshop } from "react-icons/si";
import { Code } from "lucide-react";
import { OrbitingCircles } from "../Ui/Orbiting-circles";

function About() {
  return (
    <div>
      <section id="about" className="min-h-screen">
        <div className="h-screen w-full bg-[#031727] flex flex-col items-center">
          <div
            className="text-6xl font-bold text-[#23CEFA] mt-5"
            data-aos="fade-down"
          >
            About Me
          </div>

          <div className="flex gap-5">
            <div
              className="text-xl text-white w-7xl mt-20 text-center border-2 h-fit px-10 py-10 rounded-4xl shadow-xl/100"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              I'm a Web Developer and UI/UX Designer passionate about creating
              digital experiences that are both visually appealing and highly
              functional. I specialize in building responsive websites and
              intuitive interfaces using technologies like HTML, CSS,
              JavaScript, and React, while keeping user experience at the
              forefront of every design. I love turning complex problems into
              simple, elegant solutions that people enjoy interacting with. When
              I'm not coding or designing, you can find me exploring design
              trends, sketching ideas, or experimenting with new tools to keep
              my skills sharp. Check out my projects or get in touch—I'm always
              excited to collaborate and bring ideas to life!
              <button
                className="mt-10 bg-blue-400 font-semibold px-5 py-2 rounded-xl text-white
             cursor-pointer hover:shadow-[0_0_30px_#23CEFA,0_0_20px_#23CEFA,0_0_20px_#23CEFA]"
                data-aos="zoom-in"
                data-aos-delay="200"
                onClick={() => window.open("/Web.pdf", "_blank")}
              >
                More About Me
              </button>
            </div>

            <div
              className="relative h-125 w-full flex items-center justify-center mt-10"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <OrbitingCircles>
                <SiReact size={30} />
                <SiJavascript size={30} />
                <CgWebsite size={30} />
              </OrbitingCircles>

              <OrbitingCircles radius={100} reverse>
                <SiAdobephotoshop size={30} />
                <FaGithub size={30} />
                <Code size={30} />
              </OrbitingCircles>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
