import React from "react";
import Image from "next/image";
import Project1 from "../../../public/project1.jpg";
import Project2 from "../../../public/project2.jpg";
import Project3 from "../../../public/project3.jpg";



function Projects() {
  const projects = [
    {
      image: Project1,
      title: "Zacson",
      type: "Website",
      description:
        "A clean, responsive landing page with animations and interactive sections. Built with React and Tailwind CSS.",
    },
    {
      image: Project2,
      title: "Nitro",
      type: "Website",
      description:
        "A minimal, responsive blog with comment sections, and hover animations. Built with Next.js and Tailwind CSS.",
    },
    {
      image: Project3,
      title: "Portfolio",
      type: "Website",
      description:
        "A responsive personal website to showcase projects and skills. Built with NextJs and Tailwind CSS.",
    },
  ];

  return (
    <div>
      <section id="projects" className="min-h-screen">
        <div className="h-screen w-full bg-[#031727] flex flex-col items-center">
          <div className="text-6xl font-bold text-[#23CEFA] mt-5" data-aos="fade-up">Projects</div>
          <div className="flex mt-30 gap-28">
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex flex-col h-110 w-90 rounded-3xl gap-2 cursor-pointer shadow-[0_0_20px_#23CEFA,0_0_10px_#23CEFA,0_0_10px_#23CEFA]"
                data-aos="fade-up"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  className="rounded-t-3xl object-cover w-100 h-42"
                />
                <div className="text-white text-2xl pl-4 pt-3 font-semibold">
                  {project.title}
                </div>
                <div className="text-sm opacity-70 text-white pl-4">{project.type}</div>
                <div className="pl-4 text-white text-md mt-2 w-80">{project.description}</div>
                <button
                  className="mr-25 py-1 bg-blue-400 font-semibold rounded-2xl text-white
                  transition-shadow duration-300 cursor-pointer
                  hover:shadow-[0_0_20px_#23CEFA,0_0_10px_#23CEFA,0_0_10px_#23CEFA] w-30 mt-5 ml-4"
                >
                  View Demo
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Projects;
