import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import profilePic from "../../assets/munim.jpg";
import { Typewriter } from "react-simple-typewriter";
import { SiSololearn } from "react-icons/si";
import { IoIosArrowDown } from "react-icons/io";
// import bgPic from "../../assets/bg.gif";

const Intro = () => {
  return (
      <section
        id="home"
        className="min-h-screen text-base-content flex flex-col-reverse lg:flex-row items-center justify-around px-6 md:px-12 lg:px-24 py-6"
      >
        {/* Left Side: Text Content */}
        <div className="max-w-xl space-y-6 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-primary">
            MD. SHAHAN AL MUNIM
          </h1>
          <h2 className="text-2xl font-bold text-white">
            I'm{" "}
            <span className="text-primary">
              <Typewriter
                words={[
                  "Junior Full Stack Developer",
                  "Programming Enthusiast",
                  "MERN Stack Developer",
                  "Tech Explorer",
                  "Problem Solver",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={70}
                delaySpeed={3000}
              />
            </span>
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            I craft responsive web interfaces using modern JavaScript tools and
            love building elegant, user-friendly experiences. Currently focusing
            on React.js and UI-driven design.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-4 pt-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="btn btn-outline border-primary hover:bg-primary text-white transition border-2"
            >
              Let’s Connect
            </a>

            <a
              href="https://drive.google.com/file/d/1GHIXV_J-0n1BrjWDZXMG5EQFyFKMS1JG/view?usp=drive_link"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline border-none bg-primary hover:bg-indigo-700 text-white transition"
            >
              Download Resume
            </a>
            <a
              href="https://drive.google.com/file/d/1lUTCNzZmZODqheKgVDZQUQzU4iAYQ7D1/view?usp=drive_link"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline border-none bg-primary hover:bg-indigo-700 text-white transition"
            >
              Download CV
            </a>
          </div>

          {/* Social Media Buttons */}
          <div className="flex gap-6 pt-8 justify-center md:justify-start text-white text-2xl">
            <a
              href="https://github.com/MMunim90"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-primary transition animate-bounce"
              style={{ animationDelay: "0.2s" }}
            >
              <FaGithub size={35} />
            </a>
            <a
              href="https://www.linkedin.com/in/m-munim/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-primary transition animate-bounce"
              style={{ animationDelay: "0.4s" }}
            >
              <FaLinkedin size={35} />
            </a>
            <a
              href="https://x.com/__munim__"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-primary transition animate-bounce"
              style={{ animationDelay: "0.6s" }}
            >
              <FaTwitter size={35} />
            </a>
            <a
              href="https://www.sololearn.com/en/profile/29786474"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sololearn"
              className="hover:text-primary transition animate-spin"
            >
              <SiSololearn size={35} />
            </a>
          </div>
        </div>

        <p className="mt-160 animate-bounce text-primary text-2xl font-bold justify-center hidden lg:inline"><IoIosArrowDown size={40}/></p>

        {/* Right: Image */}
        <div className="my-10 lg:my-0">
          <img
            src={profilePic}
            alt="MD. SHAHAN AL MUNIM"
            className="w-56 h-56 md:w-64 md:h-64 lg:w-[450px] lg:h-[450px] object-cover rounded-full shadow-lg border-5 border-primary"
          />
        </div>
      </section>
  );
};

export default Intro;
