import React from "react";
import { Outlet } from "react-router";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import ScrollToTopButton from "../shared/ScrollToTopButton";
import SocialIcons from "../shared/SocialIcons";
import FloatingTechBackground from "../shared/FloatingTechBackground";
import Preloader from "../shared/Preloader";

const RootLayout = () => {
  return (
    <div className="relative min-h-screen">
      <Preloader />
      <FloatingTechBackground />

      <div className="relative z-10">
        <Navbar />
        <Outlet />
        <Footer />
      </div>

      <ScrollToTopButton />

      <div className="hidden lg:block">
        <SocialIcons />
      </div>
    </div>
  );
};

export default RootLayout;