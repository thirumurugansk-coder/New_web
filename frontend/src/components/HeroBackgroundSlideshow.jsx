import React, { useState, useEffect } from "react";

export const BACKGROUND_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=85",
    title: "Eiffel Tower Promenade",
    location: "Paris, France",
  },
  {
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=85",
    title: "Taj Mahal Heritage View",
    location: "Agra, India",
  },
  {
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1920&q=85",
    title: "Roman Colosseum Walk",
    location: "Rome, Italy",
  },
  {
    image: "/hero-traveler-4.png",
    title: "Blue Domes of Santorini",
    location: "Santorini, Greece",
  },
  {
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1920&q=85",
    title: "Grand Canal Waterway",
    location: "Venice, Italy",
  },
  {
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=85",
    title: "Mount Fuji & Pagoda Trail",
    location: "Kyoto, Japan",
  },
  {
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=85",
    title: "Big Ben & Westminster Bridge",
    location: "London, United Kingdom",
  },
  {
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1920&q=85",
    title: "Sydney Opera House Harbour",
    location: "Sydney, Australia",
  },
];

const HeroBackgroundSlideshow = ({ overlayOpacity = "bg-slate-950/80" }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* 5s Cross-fading Fullscreen Background Images */}
      {BACKGROUND_SLIDES.map((slide, index) => (
        <div
          key={slide.image + index}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover object-center scale-105"
          />
        </div>
      ))}

      {/* Dark Overlay Mask for Readability */}
      <div className={`absolute inset-0 ${overlayOpacity} backdrop-blur-[2px] transition-colors`} />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
    </div>
  );
};

export default HeroBackgroundSlideshow;
