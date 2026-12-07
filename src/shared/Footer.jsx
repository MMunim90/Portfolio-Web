import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa6";
import { SiSololearn } from "react-icons/si";
import { ArrowUpRight, ArrowUp, Code2, BookOpen } from "lucide-react";

const Footer = () => {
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
      name: "YouTube",
      url: "https://www.youtube.com/@learnlogicwithmunim",
      icon: <FaYoutube />,
    },
    {
      name: "Discord",
      url: "https://discord.com/users/_munim_",
      icon: <FaDiscord />,
    },
    {
      name: "SoloLearn",
      url: "https://www.sololearn.com/en/profile/29786474",
      icon: <SiSololearn />,
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
      {/* Decorative accent */}
      <div className="pointer-events-none absolute -right-24 -top-32 h-64 w-64 rounded-full bg-[var(--color-accent-light)] opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="group inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--color-text-primary)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white transition duration-300 group-hover:rotate-6">
                <Code2 size={20} />
              </span>
              munim<span className="text-[var(--color-accent)]">.</span>
            </a>

            <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)]">
              Building ideas into reality through code, creativity, and
              continuous learning.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] px-3 py-1.5 text-xs font-medium text-[var(--color-accent-dark)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-accent)]" />
              Open to opportunities
            </div>
          </div>

          {/* Featured Blog */}
          <div className="max-w-xs">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[var(--color-text-primary)]">
              From my desk
            </h3>

            <a
              href="https://astro-maverick.netlify.app/blog/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my blog"
              className="group block cursor-pointer"
            >
              <div className="hover-3d">
                <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] p-5 transition-all duration-300 group-hover:border-[var(--color-accent)] group-hover:shadow-[0_12px_30px_rgba(13,148,136,0.12)]">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[var(--color-accent)] opacity-[0.08] blur-2xl transition-opacity duration-300 group-hover:opacity-20" />

                  <div className="relative">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--color-accent)] shadow-sm">
                      <BookOpen size={20} />
                    </div>

                    <h4 className="text-base font-semibold text-[var(--color-text-primary)]">
                      My Blog
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                      Thoughts, learnings, and ideas from my journey in
                      technology.
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
                      Explore my blog
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </div>
                </div>

                {/* DaisyUI 3D effect elements */}
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
            </a>
          </div>

          {/* Social links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[var(--color-text-primary)]">
              Connect with me
            </h3>

            <div className="flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-lg text-[var(--color-text-secondary)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Back to top */}
          <div className="md:text-right">
            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent)]"
            >
              Back to top
              <ArrowUp
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[var(--color-text-secondary)]">
            © {currentYear}{" "}
            <span className="font-semibold text-[var(--color-text-primary)]">
              MMunim
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
            Designed & built with
            <span className="font-semibold text-[var(--color-accent)]">
              care
            </span>
            <span className="text-[var(--color-accent)]">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
