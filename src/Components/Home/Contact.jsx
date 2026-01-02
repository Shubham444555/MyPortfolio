"use client";
import React from "react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Contact() {
  const formFields = [
    { label: "Full Name", type: "text", placeholder: "Enter Your Full Name" },
    { label: "Email", type: "email", placeholder: "Enter Your Email" },
    { label: "Contact Number", type: "text", placeholder: "Enter Your Contact Number" },
    { label: "Address", type: "text", placeholder: "Enter Your Address" },
  ];

  return (
    <section id="contact" className="min-h-screen bg-[#031727]">
      <div className="w-7xl mx-auto pt-10 pb-16">

      
        <h1
          className="text-6xl font-bold text-[#23CEFA] text-center mb-16"
          data-aos="fade-down"
          data-aos-delay="100"
          data-aos-duration="800"
        >
          Contact Me
        </h1>

        <div className="grid grid-cols-[1fr_1fr] gap-30">

         
          <div
            className="border border-white rounded-2xl p-8"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            <div className="flex flex-col gap-4">
              {formFields.map((field, index) => (
                <div key={index} className="flex flex-col">
                  <label className="text-white">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="h-10 bg-transparent border border-white rounded-lg text-white px-3 focus:border-blue-400 focus:outline-none mt-1"
                  />
                </div>
              ))}

              <div className="flex flex-col">
                <label className="text-white">Message</label>
                <textarea
                  className="h-40 bg-transparent border border-white rounded-lg text-white px-3 pt-3 focus:border-blue-400 focus:outline-none"
                  placeholder="Write Your Message"
                />
              </div>

              <button
                className="mt-4 cursor-pointer w-50 bg-blue-400 font-bold py-2 rounded-lg text-white hover:shadow-[0_0_30px_#23CEFA,0_0_20px_#23CEFA,0_0_20px_#23CEFA]"
                data-aos="zoom-in"
                data-aos-delay="300"
                data-aos-duration="800"
              >
                Send Message
              </button>
            </div>
          </div>

          
          <div
            className="flex flex-col gap-6 text-white w-125"
            data-aos="fade-left"
            data-aos-delay="400"
            data-aos-duration="1000"
          >
            <h2 className="text-4xl font-bold">Get In Touch With Me</h2>

            <p className="text-lg w-100">
              Have an idea, a project in mind, or something you'd like to talk
              about? I'm always open to new conversations and opportunities.
              Send a message and let's build something great together.
            </p>

            <div>
              <h3 className="text-xl font-semibold mb-3">I am available on :</h3>
              <div className="flex gap-4">
                <FaWhatsapp className="text-blue-400 text-4xl cursor-pointer" />
                <FaInstagram className="text-blue-400 text-4xl cursor-pointer" />
                <FaFacebook className="text-blue-400 text-4xl cursor-pointer" />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Contact Number :</h3>
              <p className="mt-2">+977 9867120304</p>
              <p>+977 9867120304</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Email :</h3>
              <p className="mt-2">shubhamkhana172@gmail.com</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Address :</h3>
              <p className="mt-2">Butwal-09, Milanchok</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Status :</h3>
              <p className="mt-2">Open To Work</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
