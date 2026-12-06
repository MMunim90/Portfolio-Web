
import React from "react";
import { Link as RouterLink } from "react-router";
import { Link as ScrollLink } from "react-scroll";
import { Menu, Download } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navItems = [
    { name: "Intro", to: "home" },
    { name: "About", to: "about" },
    { name: "Projects", to: "projects" },
    { name: "Skills", to: "skills" },
    { name: "Education", to: "education" },
    { name: "Courses", to: "courses" },
    { name: "Contact", to: "contact" },
  ];

  const navigationLinks = (mobile = false) =>
    navItems.map((item) => (
      <li key={item.to}>
        <ScrollLink
          to={item.to}
          smooth={true}
          duration={500}
          offset={-75}
          spy={true}
          activeClass="text-blue-600"
          className={`cursor-pointer transition-colors duration-200
            hover:text-blue-600
            ${mobile ? "block py-3 px-4" : "px-3 py-2"}
          `}
        >
          {item.name}
        </ScrollLink>
      </li>
    ));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <nav className="navbar min-h-16 px-4 lg:px-16 max-w-[1600px] mx-auto">

        {/* Logo */}
        <div className="navbar-start">
          <RouterLink
            to="/"
            className="flex items-center gap-2.5 text-gray-900 transition-opacity hover:opacity-75"
          >
            <img
              src={logo}
              alt="MMunim logo"
              className="h-10 w-auto object-contain"
            />
            <span className="text-xl font-bold tracking-tight">
              MMunim<span className="text-blue-600">.dev</span>
            </span>
          </RouterLink>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-center hidden xl:flex">
          <ul className="menu menu-horizontal items-center gap-1 text-sm font-medium text-gray-600">
            {navigationLinks()}
          </ul>
        </div>

        {/* Right Side */}
        <div className="navbar-end gap-3">

          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1GHIXV_J-0n1BrjWDZXMG5EQFyFKMS1JG/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition-all duration-200 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
          >
            <Download size={16} />
            Resume
          </a>

          {/* Mobile Navigation */}
          <div className="dropdown dropdown-end xl:hidden">
            <button
              tabIndex={0}
              type="button"
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-square text-gray-700 hover:bg-gray-100"
            >
              <Menu size={23} />
            </button>

            <ul
              tabIndex={0}
              className="menu dropdown-content mt-4 z-[1] w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-lg text-sm font-medium text-gray-700"
            >
              {navigationLinks(true)}

              <li className="border-t border-gray-100 mt-2 pt-2">
                <a
                  href="https://drive.google.com/file/d/1GHIXV_J-0n1BrjWDZXMG5EQFyFKMS1JG/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-3 px-4 text-blue-600"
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
