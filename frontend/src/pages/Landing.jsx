import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LiveSafetyMap from "../components/LiveSafetyMap";
import {
  ShieldCheck,
  Compass,
  MapPinned,
  Sparkles,
  ArrowRight,
  HeartHandshake,
  Users,
  CheckCircle2,
  Lock,
  Globe2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Camera,
  Landmark,
  Calendar,
  Clock,
  Info,
  X,
  Tag,
  Star,
  Check,
  Train,
  Ticket,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCurrency } from "../context/CurrencyContext";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=85",
    title: "Taj Mahal Heritage Sunrise",
    location: "Agra, Uttar Pradesh, India",
    landmark: "Taj Mahal",
  },
  {
    image: "/hero-traveler-5.png",
    title: "Burj Khalifa & Desert Dunes",
    location: "Dubai, United Arab Emirates",
    landmark: "Burj Khalifa",
  },
  {
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=85",
    title: "Hawa Mahal Palace of Winds",
    location: "Jaipur, Rajasthan, India",
    landmark: "Hawa Mahal",
  },
  {
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=85",
    title: "Eiffel Tower Promenade",
    location: "Paris, France",
    landmark: "Eiffel Tower",
  },
  {
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1920&q=85",
    title: "Ganga Ghats & Evening Aarti",
    location: "Varanasi, Uttar Pradesh, India",
    landmark: "Dashashwamedh Ghat",
  },
  {
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1920&q=85",
    title: "Goa Beach Palms & Fort",
    location: "Goa, India",
    landmark: "Fort Aguada & Palolem",
  },
  {
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1920&q=85",
    title: "Manhattan & Harbor View",
    location: "New York City, USA",
    landmark: "Statue of Liberty",
  },
  {
    image: "/hero-traveler-4.png",
    title: "Blue Domes of Santorini",
    location: "Santorini, Greece",
    landmark: "Oia Caldera",
  },
];

const FAMOUS_LANDMARKS_DATA = [
  {
    id: "burj-khalifa",
    name: "Burj Khalifa & Dubai Mall",
    location: "Dubai, United Arab Emirates",
    image: "/hero-traveler-5.png",
    category: "Middle East Icons",
    usdMin: 1250,
    usdMax: 1850,
    budgetTier: "Luxury / Scenic",
    safetyScore: "9.8 / 10",
    bestTime: "November – March",
    duration: "4 - 5 Days",
    breakdown: { stayUsd: 115, foodUsd: 50, transitUsd: 18, activitiesUsd: 35 },
    trainDetails: {
      nearestStation: "Burj Khalifa / Dubai Mall Metro Station (Red Line)",
      majorHub: "Dubai Union & BurJuman Station",
      trainLines: "Dubai Driverless Metro Red Line",
      ticketUsdMin: 1.5,
      ticketUsdMax: 12,
      frequency: "Every 3 – 4 minutes",
      femaleTrainSafety: "Dubai Metro features dedicated Women & Children Only Cars with air-conditioned luxury cabins and 24/7 security."
    },
    description: "The world's tallest building standing at 828 meters. Experience 148th floor observation decks, Dubai Fountain shows, and luxury desert safaris.",
    highlights: ["148th Floor At The Top Observation Deck", "Dubai Fountain Evening Show", "Desert Safari Dunes Drive", "Palm Jumeirah Boardwalk"],
    femaleSafetyTip: "Dubai is consistently ranked among the world's safest cities for women. Use women-only metro cabins and official RTA cabs."
  },
  {
    id: "taj-mahal",
    name: "Taj Mahal Heritage Monument",
    location: "Agra, Uttar Pradesh, India",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=85",
    category: "India Wonders",
    usdMin: 350,
    usdMax: 650,
    budgetTier: "Budget Friendly",
    safetyScore: "9.2 / 10",
    bestTime: "October – March",
    duration: "2 - 3 Days",
    breakdown: { stayUsd: 30, foodUsd: 15, transitUsd: 10, activitiesUsd: 12 },
    trainDetails: {
      nearestStation: "Agra Cantt Railway Station (AGC)",
      majorHub: "New Delhi Railway Station (NDLS) / Hazrat Nizamuddin",
      trainLines: "Gatimaan Express (160 km/h) & Vande Bharat Express",
      ticketUsdMin: 8,
      ticketUsdMax: 22,
      frequency: "14 Express Trains Daily from Delhi (1h 40m nonstop)",
      femaleTrainSafety: "Gatimaan & Vande Bharat feature onboard train hostesses, RPF protection, and reserved female quotas."
    },
    description: "An immense mausoleum of white marble built in Agra between 1631 and 1648 by order of Emperor Shah Jahan. One of the Seven Wonders of the World.",
    highlights: ["Sunrise Marble View", "Agra Fort Exploration", "Mehtab Bagh Sunset", "Local Handicraft Bazaars"],
    femaleSafetyTip: "Opt for 6:00 AM sunrise entry for cool weather and small crowds. Pre-booked government approved tour guides are recommended."
  },
  {
    id: "statue-of-liberty",
    name: "Statue of Liberty & Manhattan",
    location: "New York City, USA",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=85",
    category: "Americas & World",
    usdMin: 1400,
    usdMax: 2100,
    budgetTier: "Premium / Iconic",
    safetyScore: "9.1 / 10",
    bestTime: "April – June & Sept – Nov",
    duration: "5 - 7 Days",
    breakdown: { stayUsd: 135, foodUsd: 55, transitUsd: 22, activitiesUsd: 40 },
    trainDetails: {
      nearestStation: "South Ferry / Whitehall St Station (Subway 1, N, R, W Lines)",
      majorHub: "Grand Central Terminal & New York Penn Station",
      trainLines: "NYC Subway Lines 1, 4, 5, N, R & Long Island Rail Road",
      ticketUsdMin: 2.9,
      ticketUsdMax: 34,
      frequency: "Subway trains every 3 minutes (24/7 service)",
      femaleTrainSafety: "NYC Subway has 24/7 service with NYPD transit patrols and emergency call boxes on every platform."
    },
    description: "A world-famous symbol of freedom standing on Liberty Island in New York Harbor, overlooking the iconic Manhattan skyline.",
    highlights: ["Statue of Liberty Pedestal & Ferry", "Ellis Island Immigration Museum", "Brooklyn Bridge Sunset Walk", "Central Park & Times Square"],
    femaleSafetyTip: "Use OMNY contactless metro pay for fast subway access. Battery Park and Liberty ferries are heavily patrolled by U.S. Coast Guard."
  },
  {
    id: "hawa-mahal-jaipur",
    name: "Hawa Mahal & Pink City",
    location: "Jaipur, Rajasthan, India",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=85",
    category: "India Wonders",
    usdMin: 260,
    usdMax: 490,
    budgetTier: "Budget Friendly",
    safetyScore: "9.3 / 10",
    bestTime: "October – March",
    duration: "3 - 4 Days",
    breakdown: { stayUsd: 25, foodUsd: 12, transitUsd: 8, activitiesUsd: 10 },
    trainDetails: {
      nearestStation: "Jaipur Junction Railway Station (JP)",
      majorHub: "New Delhi (NDLS) & Ahmedabad Railway Hub",
      trainLines: "Ajmer Shatabdi & Vande Bharat Express",
      ticketUsdMin: 6,
      ticketUsdMax: 18,
      frequency: "20+ Daily Express Trains from Delhi (4 hrs)",
      femaleTrainSafety: "Clean AC Chair Car coaches with high RPF patrol presence and pre-booked prepaid auto rickshaw booths."
    },
    description: "The 'Palace of Winds' built in 1799 with 953 intricate honeycomb windows. Jaipur is Rajasthan's vibrant royal Pink City.",
    highlights: ["Amber Fort Elephant/Jeep Tour", "Hawa Mahal Rooftop Cafe", "City Palace Museum", "Johari Bazaar Jewelry"],
    femaleSafetyTip: "Jaipur is welcoming for solo female travelers. Use registered app cabs (Uber/Ola) and enjoy rooftop cafes facing Hawa Mahal."
  },
  {
    id: "varanasi-ghats",
    name: "Varanasi Ghats & Kashi Temple",
    location: "Varanasi, Uttar Pradesh, India",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=85",
    category: "India Wonders",
    usdMin: 210,
    usdMax: 410,
    budgetTier: "Budget Friendly",
    safetyScore: "9.1 / 10",
    bestTime: "November – February",
    duration: "2 - 3 Days",
    breakdown: { stayUsd: 20, foodUsd: 10, transitUsd: 6, activitiesUsd: 8 },
    trainDetails: {
      nearestStation: "Varanasi Junction (BSB) / Banaras Station (BSBS)",
      majorHub: "New Delhi (NDLS) & Howrah Kolkata (HWH)",
      trainLines: "Vande Bharat Express (NDLS to BSB in 8 hrs) & Shiv Ganga Exp",
      ticketUsdMin: 7,
      ticketUsdMax: 24,
      frequency: "15+ Daily Trains connecting major metro hubs",
      femaleTrainSafety: "Vande Bharat Express to Varanasi offers fast 8-hour travel with dedicated security and clean onboard facilities."
    },
    description: "The spiritual capital of India situated on the banks of the sacred Ganges River. Famous for ancient temples and Ganga Aarti ceremonies.",
    highlights: ["Evening Ganga Aarti at Dashashwamedh", "Sunrise Boat Ride on Ganges", "Kashi Vishwanath Corridor", "Sarnath Buddha Stupa"],
    femaleSafetyTip: "Attend the 6:30 PM Ganga Aarti from a reserved boat or elevated hotel balcony for an uncrowded experience."
  },
  {
    id: "goa-beaches",
    name: "Goa Beaches & Historic Forts",
    location: "Goa, India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85",
    category: "India Wonders",
    usdMin: 290,
    usdMax: 560,
    budgetTier: "Moderate",
    safetyScore: "9.5 / 10",
    bestTime: "November – February",
    duration: "4 - 6 Days",
    breakdown: { stayUsd: 32, foodUsd: 18, transitUsd: 10, activitiesUsd: 15 },
    trainDetails: {
      nearestStation: "Madgaon Junction (MAO) / Thivim Station (THVM)",
      majorHub: "Mumbai CSMT / Panvel & Bengaluru City",
      trainLines: "Vande Bharat Express (CSMT to MAO) & Jan Shatabdi",
      ticketUsdMin: 9,
      ticketUsdMax: 28,
      frequency: "10+ Scenic Konkan Railway Trains through lush tunnels",
      femaleTrainSafety: "The Konkan Railway is one of India's most scenic and safe railway lines with high tourist safety patrols."
    },
    description: "Famous for palm-fringed beaches, Portuguese colonial architecture, Fort Aguada, and vibrant beach shacks.",
    highlights: ["Fort Aguada & Lighthouse View", "Palolem & Vagator Beaches", "Old Goa Basilica of Bom Jesus", "Dudhsagar Waterfalls Trek"],
    femaleSafetyTip: "South Goa (Palolem, Agonda) is quiet, relaxing, and very popular among solo female travelers. Goa Tourist Police operate 24/7."
  },
  {
    id: "munnar-kerala",
    name: "Munnar Tea Gardens & Hills",
    location: "Munnar, Kerala, India",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=85",
    category: "India Wonders",
    usdMin: 235,
    usdMax: 445,
    budgetTier: "Budget Friendly",
    safetyScore: "9.7 / 10",
    bestTime: "September – March",
    duration: "3 - 4 Days",
    breakdown: { stayUsd: 26, foodUsd: 12, transitUsd: 8, activitiesUsd: 10 },
    trainDetails: {
      nearestStation: "Ernakulam Junction (ERS) / Aluva Station (AWY) - 110 km away",
      majorHub: "Kochi Ernakulam Railway Hub",
      trainLines: "Vande Bharat Express & Kerala Express",
      ticketUsdMin: 5,
      ticketUsdMax: 20,
      frequency: "Frequent train connections to Kochi + KSRTC mountain bus",
      femaleTrainSafety: "Kerala is officially rated as India's safest state for women travelers, featuring friendly local communities."
    },
    description: "Nestled in the Western Ghats mountain range in Kerala, Munnar is famous for rolling green tea plantations and misty valleys.",
    highlights: ["Tata Tea Museum & Plantation Walk", "Anamudi Peak Viewpoint", "Mattupetty Dam Boating", "Eravikulam National Park (Nilgiri Tahr)"],
    femaleSafetyTip: "Enjoy morning walks through tea estates. Kerala homestays provide warm, secure, family-hosted stays."
  },
  {
    id: "amritsar-golden-temple",
    name: "Golden Temple Harmandir Sahib",
    location: "Amritsar, Punjab, India",
    image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=85",
    category: "India Wonders",
    usdMin: 190,
    usdMax: 375,
    budgetTier: "Budget Friendly",
    safetyScore: "9.6 / 10",
    bestTime: "October – March",
    duration: "2 - 3 Days",
    breakdown: { stayUsd: 22, foodUsd: 8, transitUsd: 5, activitiesUsd: 6 },
    trainDetails: {
      nearestStation: "Amritsar Junction Railway Station (ASR)",
      majorHub: "New Delhi Railway Station (NDLS)",
      trainLines: "Amritsar Vande Bharat Express & Swarna Shatabdi",
      ticketUsdMin: 7,
      ticketUsdMax: 22,
      frequency: "12+ Express Trains daily from Delhi (5h 30m journey)",
      femaleTrainSafety: "Swarna Shatabdi & Vande Bharat provide top-tier comfort with complimentary dining and high security."
    },
    description: "The holiest gurdwara of Sikhism, coated in real gold foil and surrounded by the serene Amrit Sarovar holy tank.",
    highlights: ["Pavitra Sarovar Parikrama", "World's Largest Free Kitchen (Langar)", "Wagah Border Ceremony", "Jallianwala Bagh Memorial"],
    femaleSafetyTip: "Open 24/7, the Golden Temple complex is peaceful, welcoming, and universally safe for women at any hour."
  }
];

const features = [
  {
    icon: ShieldCheck,
    title: "AI Safety Radar & Heatmaps",
    desc: "Real-time area safety signals, crowd density metrics, and lighting ratings designed to keep solo female travelers safe 24/7.",
    tag: "Safety First",
  },
  {
    icon: Sparkles,
    title: "Smart Itinerary Generator",
    desc: "Personalized trip planning matching your pace, budget, and travel style while picking verified safe routes.",
    tag: "AI Powered",
  },
  {
    icon: MapPinned,
    title: "Saved Destinations & Vault",
    desc: "Bookmark hidden gems, store trip notes, and manage your saved itineraries seamlessly across devices.",
    tag: "Convenience",
  },
  {
    icon: HeartHandshake,
    title: "Female Traveler Network",
    desc: "Connect with female solo travelers, swap genuine reviews on stays, and share verified safe travel tips.",
    tag: "Community",
  },
];

const Landing = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All Landmarks");
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const { currentCurrency, setCurrencyCode, currencies, formatAmount, formatRange } = useCurrency();

  // Auto-change background image every 5 seconds (5000ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const activeSlide = HERO_SLIDES[currentSlide];

  const filteredLandmarks =
    activeCategory === "All Landmarks"
      ? FAMOUS_LANDMARKS_DATA
      : FAMOUS_LANDMARKS_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-ocean-500 selection:text-white">
      <Navbar />

      {/* FULL BACKGROUND HERO SECTION (Auto-changes background every 5s) */}
      <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden py-16">
        {/* Fullscreen Background Images with 5s Cross-fade */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.image + index}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover object-center transition-transform duration-[7000ms] ease-out scale-105"
            />
          </div>
        ))}

        {/* Ultra-clear Background Overlay Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-slate-950/30" />

        {/* Hero Content Grid */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 w-full">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline & Call to Action */}
            <div className="space-y-6 lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-ocean-500/40 bg-slate-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ocean-300 backdrop-blur-md shadow-lg">
                <ShieldCheck className="h-4 w-4 text-lagoon-400" />
                <span>Smart Tourism & Solo Women Safety</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15] drop-shadow-md">
                Explore Dubai, India & world wonders with{" "}
                <span className="bg-gradient-to-r from-ocean-400 via-lagoon-300 to-emerald-400 bg-clip-text text-transparent">
                  complete confidence.
                </span>
              </h1>

              <p className="text-lg text-slate-200 leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow">
                TourSafe AI combines real-time safety scores, intelligent trip planning, landmark budgets in {currentCurrency.name} ({currentCurrency.symbol}), and train & flight transit details for world-famous places.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/signup"
                  className="btn-primary w-full sm:w-auto text-base px-8 py-3.5 bg-gradient-to-r from-ocean-600 to-lagoon-500 hover:from-ocean-500 hover:to-lagoon-400 shadow-xl shadow-ocean-600/40"
                >
                  Get Started Free <ArrowRight className="h-5 w-5 ml-1" />
                </Link>
                <Link
                  to="/login"
                  className="btn-secondary w-full sm:w-auto text-base px-6 py-3.5 !border-white/30 !bg-slate-900/80 !text-white hover:!bg-white/20 backdrop-blur-md"
                >
                  Sign In to Account
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-white/15 flex items-center justify-center lg:justify-start gap-6 text-xs font-medium text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-lagoon-400" /> World-Famous Landmarks
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-400 font-bold">{currentCurrency.symbol}</span> Currency: {currentCurrency.code}
                </div>
                <div className="flex items-center gap-1.5">
                  <Train className="h-4 w-4 text-sky-400" /> Railway & Airport Guides
                </div>
              </div>
            </div>

            {/* Right Column: Featured Landmark Photo Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Glowing Frame */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-ocean-500 via-lagoon-400 to-emerald-400 opacity-40 blur-xl" />

                {/* Featured Photo Container */}
                <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-900 shadow-2xl group">
                  <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.title}
                      className="h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  </div>

                  {/* Active Slide Glass Card Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-slate-950/85 p-4 shadow-xl backdrop-blur-md space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-ocean-300">
                        <MapPin className="h-4 w-4 text-lagoon-400" />
                        <span className="font-display font-bold text-white text-base">{activeSlide.location}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Landmark className="h-3 w-3 text-amber-400" /> {activeSlide.landmark}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 font-medium">
                      {activeSlide.title}
                    </p>

                    {/* Progress Counter & Dots */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-[200px]">
                        {HERO_SLIDES.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            className={`h-2 rounded-full transition-all duration-500 flex-shrink-0 ${
                              idx === currentSlide
                                ? "w-5 bg-gradient-to-r from-ocean-400 to-lagoon-400"
                                : "w-1.5 bg-white/30 hover:bg-white/60"
                            }`}
                            aria-label={`Switch to slide ${idx + 1}`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 flex-shrink-0">
                        {currentSlide + 1} / {HERO_SLIDES.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Arrow Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-slate-950/70 text-white border border-white/20 backdrop-blur-md transition hover:bg-slate-900 hover:scale-110 active:scale-95"
          aria-label="Previous Background"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-slate-950/70 text-white border border-white/20 backdrop-blur-md transition hover:bg-slate-900 hover:scale-110 active:scale-95"
          aria-label="Next Background"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </section>

      {/* LIVE INTERACTIVE SAFETY RADAR MAP SECTION */}
      <section className="py-20 px-5 bg-slate-950 border-y border-white/10 relative overflow-hidden">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Compass className="h-4 w-4 animate-spin-slow" /> Real-time Global Map
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl leading-tight">
              Interactive Live <span className="text-emerald-400">Safety & GPS Map</span>
            </h2>
            <p className="text-slate-300 text-base">
              Explore safety ratings, emergency helplines, police precincts, and safe transit hubs in real-time across major world destinations.
            </p>
          </div>

          <LiveSafetyMap height="580px" initialLocationId="dubai-burj" />
        </div>
      </section>

      {/* FAMOUS LANDMARKS, TRAVEL INFORMATION, DYNAMIC CURRENCY & TRAIN EXPLORER */}
      <section className="py-24 px-5 bg-slate-900/70 border-y border-white/10 relative">
        <div className="mx-auto max-w-7xl space-y-12">
          {/* Header Title */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-lagoon-500/40 bg-lagoon-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lagoon-300">
              <Landmark className="h-4 w-4" /> World-Famous Places Guide
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl leading-tight">
              Famous Places, Budgets in <span className="text-lagoon-300">{currentCurrency.name} ({currentCurrency.symbol})</span> & Transit Details
            </h2>
            <p className="text-slate-300 text-base">
              Explore Burj Khalifa Dubai, Taj Mahal, Statue of Liberty NYC, Hawa Mahal Jaipur, Varanasi, Goa Beaches, Munnar, Golden Temple & world icons.
            </p>

            {/* CURRENCY SELECTOR PILLS IN SECTION */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <span className="text-xs font-semibold text-slate-400">Change Currency:</span>
              <div className="flex gap-1.5 bg-slate-950/80 p-1.5 rounded-2xl border border-white/15">
                {currencies.map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => setCurrencyCode(curr.code)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      currentCurrency.code === curr.code
                        ? "bg-gradient-to-r from-ocean-500 to-lagoon-500 text-white shadow-md"
                        : "text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {curr.flag} {curr.code} ({curr.symbol})
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {["All Landmarks", "Middle East Icons", "India Wonders", "Europe Icons", "Americas & World"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-ocean-500 to-lagoon-500 text-white shadow-lg shadow-ocean-500/30 scale-105"
                      : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Landmark Cards Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filteredLandmarks.map((landmark) => (
              <div
                key={landmark.id}
                className="group relative overflow-hidden rounded-3xl border border-white/15 bg-slate-950 p-4 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-ocean-400/50 hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Photo with Overlay Badges */}
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl">
                    <img
                      src={landmark.image}
                      alt={landmark.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                    {/* Top Safety Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-slate-950/80 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-emerald-400 border border-emerald-500/30">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Safety {landmark.safetyScore}</span>
                    </div>

                    {/* Top Category Badge */}
                    <div className="absolute top-3 right-3 rounded-full bg-ocean-500/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                      {landmark.budgetTier}
                    </div>

                    {/* Bottom Location */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <span className="text-xs font-semibold flex items-center gap-1 drop-shadow truncate">
                        <MapPin className="h-3.5 w-3.5 text-ocean-300 flex-shrink-0" /> {landmark.location}
                      </span>
                    </div>
                  </div>

                  {/* Content Info */}
                  <div className="pt-4 space-y-3">
                    <h3 className="font-bold text-lg text-white group-hover:text-ocean-300 transition-colors leading-snug">
                      {landmark.name}
                    </h3>

                    {/* Dynamic Weekly Budget Banner */}
                    <div className="rounded-2xl border border-lagoon-500/30 bg-lagoon-500/10 p-3 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-lagoon-300 tracking-wider">
                          Est. Weekly Budget ({currentCurrency.code})
                        </span>
                        <p className="text-base font-extrabold text-white">
                          {formatRange(landmark.usdMin, landmark.usdMax)}
                        </p>
                      </div>
                      <div className="h-9 w-9 rounded-xl bg-lagoon-500/20 flex items-center justify-center text-lagoon-400 font-extrabold text-sm">
                        {currentCurrency.symbol}
                      </div>
                    </div>

                    {/* Train Transit Info Tag */}
                    <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 space-y-1">
                      <span className="text-[10px] font-bold text-sky-300 uppercase tracking-wider flex items-center gap-1">
                        <Train className="h-3.5 w-3.5 text-sky-400" /> Nearest Train Station
                      </span>
                      <p className="text-xs font-bold text-white truncate">{landmark.trainDetails.nearestStation}</p>
                    </div>

                    {/* Quick Specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                      <div className="flex items-center gap-1.5 bg-white/5 rounded-xl p-2">
                        <Calendar className="h-3.5 w-3.5 text-ocean-400 flex-shrink-0" />
                        <span className="truncate">{landmark.bestTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-white/5 rounded-xl p-2">
                        <Clock className="h-3.5 w-3.5 text-lagoon-400 flex-shrink-0" />
                        <span>{landmark.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Detailed Info Button */}
                <div className="pt-4">
                  <button
                    onClick={() => setSelectedLandmark(landmark)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 py-2.5 text-xs font-bold text-white transition hover:bg-gradient-to-r hover:from-ocean-600 hover:to-lagoon-500 hover:border-transparent active:scale-95 shadow-md"
                  >
                    <Info className="h-4 w-4 text-lagoon-400 group-hover:text-white" /> View Budget & Train Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANDMARK BUDGET, TRAIN DETAILS & TRAVEL INFO MODAL */}
      {selectedLandmark && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-fadeUp">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 bg-slate-900 p-6 sm:p-8 shadow-2xl space-y-6">
            {/* Close Button */}
            <button
              onClick={() => setSelectedLandmark(null)}
              className="absolute right-5 top-5 h-9 w-9 flex items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header Image */}
            <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl">
              <img
                src={selectedLandmark.image}
                alt={selectedLandmark.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="text-xs font-bold text-lagoon-300 bg-lagoon-500/20 px-3 py-1 rounded-full border border-lagoon-500/30 uppercase tracking-wider">
                  {selectedLandmark.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedLandmark.name}</h3>
                <p className="text-sm text-slate-200 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-ocean-400" /> {selectedLandmark.location}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-300 leading-relaxed">{selectedLandmark.description}</p>

            {/* Train & Railway Details Banner */}
            <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-5 space-y-3">
              <h4 className="font-bold text-sky-200 text-base flex items-center gap-2">
                <Train className="h-5 w-5 text-sky-400" /> Train Station & Transit Details
              </h4>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950/70 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Nearest Station</span>
                  <p className="font-bold text-white">{selectedLandmark.trainDetails.nearestStation}</p>
                </div>
                <div className="bg-slate-950/70 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Major Railway Hub</span>
                  <p className="font-bold text-white">{selectedLandmark.trainDetails.majorHub}</p>
                </div>
                <div className="bg-slate-950/70 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Train Lines & Express</span>
                  <p className="font-bold text-white">{selectedLandmark.trainDetails.trainLines}</p>
                </div>
                <div className="bg-slate-950/70 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Train Ticket Fare ({currentCurrency.code})</span>
                  <p className="font-bold text-emerald-400">
                    {formatRange(selectedLandmark.trainDetails.ticketUsdMin, selectedLandmark.trainDetails.ticketUsdMax)}
                  </p>
                </div>
              </div>

              {/* Train Safety Insight */}
              <div className="pt-2 border-t border-sky-500/20 text-xs text-sky-200">
                <span className="font-bold text-sky-300">Train Safety & Features: </span>
                {selectedLandmark.trainDetails.femaleTrainSafety}
              </div>
            </div>

            {/* Estimated Budget Breakdown Grid in Dynamic Currency */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-base flex items-center gap-2">
                <span className="text-emerald-400 font-extrabold">{currentCurrency.symbol}</span> Estimated Travel Budget ({currentCurrency.name})
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950 p-3 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Stay / Hotel</span>
                  <p className="text-sm font-extrabold text-emerald-400 mt-1">
                    {formatAmount(selectedLandmark.breakdown.stayUsd)} / night
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950 p-3 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Food & Dining</span>
                  <p className="text-sm font-extrabold text-emerald-400 mt-1">
                    {formatAmount(selectedLandmark.breakdown.foodUsd)} / day
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950 p-3 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Local Transport</span>
                  <p className="text-sm font-extrabold text-emerald-400 mt-1">
                    {formatAmount(selectedLandmark.breakdown.transitUsd)} / day
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950 p-3 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Sightseeing</span>
                  <p className="text-sm font-extrabold text-emerald-400 mt-1">
                    {formatAmount(selectedLandmark.breakdown.activitiesUsd)} / day
                  </p>
                </div>
              </div>
            </div>

            {/* Travel Specs Info */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-4 space-y-1">
                <span className="text-xs font-semibold text-ocean-300 flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> Best Time to Visit
                </span>
                <p className="text-sm font-bold text-white">{selectedLandmark.bestTime}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950 p-4 space-y-1">
                <span className="text-xs font-semibold text-lagoon-300 flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> Recommended Duration
                </span>
                <p className="text-sm font-bold text-white">{selectedLandmark.duration}</p>
              </div>
            </div>

            {/* Top Highlights */}
            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm">Must-See Highlights & Attractions</h4>
              <div className="flex flex-wrap gap-2">
                {selectedLandmark.highlights.map((h, idx) => (
                  <span key={idx} className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-lagoon-400" /> {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Solo Female Safety Tip */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-1">
              <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4 text-emerald-400" /> Solo Female Traveler Safety Insight ({selectedLandmark.safetyScore})
              </span>
              <p className="text-xs text-emerald-200 leading-relaxed">{selectedLandmark.femaleSafetyTip}</p>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setSelectedLandmark(null)}
                className="w-1/2 rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-slate-300 hover:bg-white/10"
              >
                Close Guide
              </button>
              <Link
                to="/signup"
                className="w-1/2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-ocean-500 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-ocean-400 hover:to-lagoon-400 shadow-lg"
              >
                Plan Trip to Landmark <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Feature Highlights Grid */}
      <section className="py-24 px-5 bg-slate-900/40">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="rounded-full border border-ocean-500/30 bg-ocean-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ocean-300">
              Built for Modern Explorers
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Designed to make every trip seamless & secure
            </h2>
            <p className="text-slate-400">
              Tools created specifically for safety, ease of travel, and complete peace of mind.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={idx}
                  className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft transition hover:-translate-y-1 hover:border-ocean-500/50 hover:bg-white/10"
                >
                  <div className="mb-4 inline-flex items-center justify-between w-full">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean-500/20 text-ocean-400 group-hover:bg-ocean-500 group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300">
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Empowering Solo Female Travelers Showcase */}
      <section className="py-20 px-5">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-ocean-950 to-slate-900 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-lagoon-500/30 bg-lagoon-500/10 px-4 py-1.5 text-xs font-semibold text-lagoon-300">
                <Users className="h-4 w-4" /> Women Travel Community
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl leading-tight">
                Empowering women to explore Dubai, India & world icons with zero fear.
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Whether you're visiting Dubai Burj Khalifa, Rajasthan palaces, or backpacking solo across Europe,
                TourSafe AI provides safety intelligence, safe stay recommendations, and community alerts.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Verified Women-Friendly Accommodations & Hotels Worldwide",
                  "Incident Monitoring & Emergency Assistance",
                  "Neighborhood Night Walk Lighting & Crowd Scores",
                  "Community Safe-Zone Heatmaps updated in real time",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-lagoon-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link to="/signup" className="btn-primary bg-lagoon-500 hover:bg-lagoon-600">
                  Join Free & Start Planning <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
                <img
                  src="/hero-traveler-5.png"
                  alt="Solo female traveler in Dubai facing Burj Khalifa"
                  className="h-96 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-display text-lg font-bold">Women-First Travel & Community Safety</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-5">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-ocean-600 via-ocean-700 to-lagoon-600 p-10 sm:p-14 text-center shadow-soft space-y-6">
          <Compass className="h-12 w-12 text-lagoon-300 mx-auto animate-spin-slow" />
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Ready to experience safer, smarter travel worldwide?
          </h2>
          <p className="text-slate-100 max-w-xl mx-auto text-base">
            Create your free account today to plan itineraries, save safe trips, and explore destinations with complete confidence.
          </p>
          <div className="pt-2">
            <Link to="/signup" className="btn-primary text-slate-900 bg-white hover:bg-slate-100 font-bold px-8 py-3.5 text-base">
              Get Started Free Today
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
