"use client";
import React from "react";
import { ScrollVelocityContainer, ScrollVelocityRow } from "../Ui/ScrollVelocityRow";
import Image from "next/image";
import Html from "../../../public/html.png";
import Css from "../../../public/css.png";
import Javascript from "../../../public/javascript.png";
import Github from "../../../public/github.png";
import Framer from '../../../public/framer.png'
import Nextjs from "../../../public/nextjs.png";
import Tailwind from "../../../public/tailwind.png";
import Ui from '../../../public/ui.png'
import Expo from '../../../public/expo.png'
import Figma from '../../../public/figma.png'
import Nodejs from '../../../public/nodejs.png'
import Npm from '../../../public/npm.png'
import Mysql from '../../../public/mySql.png'


function Skills() {

  const skill2 = [Npm , Nodejs , Ui , Expo ,  Figma , Framer , Mysql  ]
  const skill1 = [ Html , Css , Javascript , Github , Nextjs , Tailwind]
  return (
    <div>
      <section id="skills" className="min-h-screen">
        <div
          className="h-screen w-full bg-[#031727] flex flex-col items-center"
          data-aos="fade-up"
          data-aos-duration="500"
        >

          <div
            className="text-6xl font-bold text-[#23CEFA] mt-5"
            data-aos="fade-down"
            data-aos-delay="100"
            data-aos-duration="800"
          >
            Skills
          </div>

          <ScrollVelocityContainer
            className="text-4xl font-bold md:text-7xl w-325 flex flex-col gap-5 mt-25"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            <ScrollVelocityRow baseVelocity={10} direction={1}>
              {skill1.map((val , i) => (
                <div key={i}>
                  <Image src={val} className="object-cover mr-10" alt="First"/>
                </div>
              ))}
            </ScrollVelocityRow>

            <ScrollVelocityRow baseVelocity={10} direction={-1}>
              {skill2.map((val , i) => (
                <div key={i}>
                  <Image src={val} className="object-cover mr-10" alt="Second"/>
                </div>
              ))}
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>
      </section>
    </div>
  );
}

export default Skills;
