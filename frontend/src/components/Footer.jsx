import React from "react";
import { Compass, Twitter, Instagram, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-ocean-950 px-5 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2 text-white">
          <Compass className="h-6 w-6 text-lagoon-400" />
          <span className="font-display font-bold">TourSafe AI</span>
        </div>
        <p className="text-sm text-slate-400">Travel smart. Travel safe. &copy; {new Date().getFullYear()} TourSafe AI.</p>
        <div className="flex gap-4">
          <Twitter className="h-5 w-5 cursor-pointer hover:text-white" />
          <Instagram className="h-5 w-5 cursor-pointer hover:text-white" />
          <Github className="h-5 w-5 cursor-pointer hover:text-white" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
