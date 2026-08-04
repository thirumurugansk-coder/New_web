import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import HeroBackgroundSlideshow from "./HeroBackgroundSlideshow";

const DashboardLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <HeroBackgroundSlideshow overlayOpacity="bg-slate-950/85" />
      <div className="relative z-10">
        <Navbar />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar />
          <main className="flex-1 px-5 py-8 sm:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
