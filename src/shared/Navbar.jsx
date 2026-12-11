import React from "react";
import { Link as RouterLink } from "react-router";
import { Link as ScrollLink } from "react-scroll";
import { Menu, Download, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navItems = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Education", to: "education" },
    { name: "Courses", to: "courses" },
    { name: "Projects", to: "projects" },
    { name: "CP", to: "competitive-programming" },
    { name: "Achievements", to: "achievements" },
    { name: "Contact", to: "contact" },
  ];

  const resumeLink =
  "https://drive.google.com/uc?export=download&id=1b-O5iPcM5sXBTTHfhzrJAP30RDfroF5o";

  return (
    <header className="sticky top-0 z-50 bg-primary backdrop-blur-xl">
      <nav className="max-w-[1500px] mx-auto px-5 md:px-10 lg:px-16 h-[76px] flex items-center justify-between">
        {/* Brand */}
        <RouterLink to="/" className="flex items-center gap-2 group shrink-0">
          <img src={logo} alt="MMunim" className="w-9 h-9 object-contain" />

          <span className="text-xl font-bold tracking-tight text-content-primary">
            munim<span className="text-accent">.</span>
          </span>
        </RouterLink>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1 p-1.5 rounded-full border border-line bg-surface-secondary">
            {navItems.map((item) => (
              <li key={item.to}>
                <ScrollLink
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-76}
                  spy={true}
                  activeClass="!bg-primary !text-accent !shadow-sm"
                  className="block cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium text-content-secondary transition-all duration-200 hover:text-content-primary"
                >
                  {item.name}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Resume */}
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0F766E] transition-all duration-300"
          >
            <Download size={15} />
            Resume
            <ArrowUpRight size={14} />
          </a>

          {/* Mobile Menu */}
          <div className="dropdown dropdown-end lg:hidden">
            <button
              tabIndex={0}
              type="button"
              aria-label="Open navigation menu"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-line text-content-secondary hover:bg-surface-muted hover:text-content-primary transition-colors"
            >
              <Menu size={20} />
            </button>

            <ul
              tabIndex={0}
              className="dropdown-content menu mt-4 z-[1] w-60 rounded-2xl border border-line bg-primary p-3 shadow-xl shadow-black/5 text-sm"
            >
              <li className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-content-muted">
                Navigation
              </li>

              {navItems.map((item) => (
                <li key={item.to}>
                  <ScrollLink
                    to={item.to}
                    smooth={true}
                    duration={500}
                    offset={-76}
                    spy={true}
                    activeClass="!bg-accent-light !text-accent"
                    className="rounded-lg px-3 py-3 text-content-secondary hover:bg-surface-secondary hover:text-accent"
                  >
                    {item.name}
                  </ScrollLink>
                </li>
              ))}

              <li className="border-t border-line mt-2 pt-2 lg:hidden">
                <a
                  href={resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-accent"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
