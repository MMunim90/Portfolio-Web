import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa6";
import { SiSololearn } from "react-icons/si";
import { ArrowUpRight, MapPin, Download, Clock3 } from "lucide-react";
import TextTransition, { presets } from "react-text-transition";
import profilePic from "../../assets/munim.jpg";

const Intro = () => {
  const [index, setIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState("");

  const socials = [
    {
      name: "GitHub",
      url: "https://github.com/MMunim90",
      icon: <FaGithub />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/m-munim/",
      icon: <FaLinkedin />,
    },
    {
      name: "Twitter",
      url: "https://x.com/__munim__",
      icon: <FaTwitter />,
    },
    {
      name: "SoloLearn",
      url: "https://www.sololearn.com/en/profile/29786474",
      icon: <SiSololearn />,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@learnlogicwithmunim",
      icon: <FaYoutube />,
    },
    {
      name: "Discord",
      url: "https://discord.com/users/_munim_",
      icon: <FaDiscord />,
    },
  ];

  const ROLES = [
    "Software Developer",
    "MERN Developer",
    "Problem Solver",
    "Programmer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen bg-primary text-content-primary px-6 md:px-12 lg:px-24 flex items-center py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Top Label */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-5 mb-12">
          <span className="text-xs md:text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
            Portfolio / {new Date().getFullYear()}
          </span>

          <div className="flex items-center gap-2 text-sm text-content-secondary">
            <MapPin size={15} />
            Bangladesh
          </div>
        </div>

        {/* Main Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <p className="text-sm font-medium text-accent mb-5 tracking-wide">
              HELLO, I'M
            </p>

            <h1 className="name-scanner text-5xl sm:text-6xl md:text-7xl lg:text-[100px] font-bold leading-[0.95] tracking-[-0.06em]">
              <span>SHAHAN</span>
              <br />
              <span>
                AL MUNIM<span className="text-accent">.</span>
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-xl md:text-2xl font-medium text-content-secondary">
              <span>Building as a</span>

              <span className="text-accent inline-flex">
                <TextTransition springConfig={presets.smooth}>
                  {ROLES[index]}
                </TextTransition>
              </span>
            </div>

            <p className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-content-secondary">
              I enjoy turning ideas into functional digital experiences. Focused
              on JavaScript, React, and modern web technologies, with a strong
              passion for problem-solving and continuous learning.
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group hidden sm:inline-flex items-center gap-3 bg-[var(--color-text-primary)] text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-[var(--color-accent-hover)] transition-all duration-300"
              >
                Let's talk
                <ArrowUpRight
                  size={17}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </a>

              <a
                href="https://drive.google.com/uc?export=download&id=1b-O5iPcM5sXBTTHfhzrJAP30RDfroF5o"
                download="Munim-Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-line text-sm font-medium text-content-secondary hover:border-accent hover:text-accent transition-all"
              >
                <Download size={16} />
                Resume
              </a>

              <a
                href="https://drive.google.com/file/d/1Xm-LLC0Xy_9LNpg3QYIea4PAkc--ZO2e/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-content-secondary hover:text-accent transition-colors"
              >
                View CV ↗
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center gap-6">
              <span className="text-xs uppercase tracking-widest text-content-muted">
                Find me on
              </span>

              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="text-xl text-content-secondary hover:text-accent transition-all duration-200 hover:-translate-y-1"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Content: Portrait */}

          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 lg:w-full lg:max-w-[340px]">
              {/* Background Frame */}
              <div className="absolute inset-0 translate-x-4 translate-y-4 border border-line rounded-2xl"></div>

              {/* Transparent Live Clock */}
              <div className="absolute -top-5 -left-5 z-20 flex items-center gap-2.5 rounded-xl border border-white/30 bg-white/50 backdrop-blur-md px-4 py-3 shadow-sm">
                <Clock3 size={17} className="text-accent" />

                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-content-muted">
                    Local time
                  </p>
                  <p className="text-sm font-semibold tracking-wider text-content-primary tabular-nums">
                    {currentTime}
                  </p>
                </div>
              </div>

              {/* Profile Image */}
              <div className="relative w-full h-full overflow-hidden rounded-2xl bg-surface-muted">
                <img
                  src={profilePic}
                  alt="MD. Shahan Al Munim"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Currently Learning Badge */}
              <div className="absolute -bottom-5 -left-5 z-20 bg-primary border border-line rounded-xl px-4 py-3 shadow-sm">
                <p className="text-xs text-content-muted uppercase tracking-wider">
                  Currently
                </p>
                <p className="text-sm font-semibold text-content-primary mt-1">
                  Learning & Building
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="mt-20 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between gap-3 text-xs text-content-muted uppercase tracking-widest">
          <span>Developer · Problem Solver · Learner</span>

          <span className="flex items-center gap-2">
            Scroll to explore
            <span className="inline-block animate-bounce text-base">↓</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Intro;
