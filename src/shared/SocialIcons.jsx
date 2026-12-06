
import React, { useEffect, useState } from "react";
import {
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaYoutube,
} from "react-icons/fa";
import { FaDiscord } from "react-icons/fa6";
import { SiSololearn } from "react-icons/si";

const SocialIcons = () => {
  const [isVisible, setIsVisible] = useState(false);

  const socialLinks = [
    {
      icon: <FaTwitter />,
      url: "https://x.com/__munim__",
      label: "Twitter",
      hoverColor: "hover:bg-[#000000] hover:border-[#000000]",
    },
    {
      icon: <FaLinkedinIn />,
      url: "https://www.linkedin.com/in/m-munim/",
      label: "LinkedIn",
      hoverColor: "hover:bg-[#0A66C2] hover:border-[#0A66C2]",
    },
    {
      icon: <FaGithub />,
      url: "https://github.com/MMunim90",
      label: "GitHub",
      hoverColor: "hover:bg-[#24292F] hover:border-[#24292F]",
    },
    {
      icon: <SiSololearn />,
      url: "https://www.sololearn.com/en/profile/29786474",
      label: "SoloLearn",
      hoverColor: "hover:bg-[#149EF2] hover:border-[#149EF2]",
    },
    {
      icon: <FaYoutube />,
      url: "https://www.youtube.com/@learnlogicwithmunim",
      label: "YouTube",
      hoverColor: "hover:bg-[#FF0000] hover:border-[#FF0000]",
    },
    {
      icon: <FaDiscord />,
      url: "https://discord.com/users/_munim_",
      label: "Discord",
      hoverColor: "hover:bg-[#5865F2] hover:border-[#5865F2]",
    },
  ];

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", toggleVisibility, {
      passive: true,
    });

    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={`fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 transition-all duration-500 lg:flex ${
        isVisible
          ? "translate-x-0 opacity-100"
          : "pointer-events-none -translate-x-8 opacity-0"
      }`}
    >
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          title={link.label}
          className={`group flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-accent-border)] bg-white/90 text-lg text-[var(--color-accent)] shadow-[0_4px_15px_rgba(13,148,136,0.10)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:text-white hover:shadow-[0_8px_20px_rgba(13,148,136,0.20)] ${link.hoverColor}`}
        >
          <span className="transition-transform duration-300 group-hover:scale-110">
            {link.icon}
          </span>
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;
