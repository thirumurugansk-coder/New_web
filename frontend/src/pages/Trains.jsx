import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Train,
  MapPin,
  ShieldCheck,
  Search,
  Clock,
  Info,
  X,
  ArrowRight,
  Sparkles,
  Ticket,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Compass,
  DollarSign,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LiveSafetyMap from "../components/LiveSafetyMap";
import { useCurrency } from "../context/CurrencyContext";
import HeroBackgroundSlideshow from "../components/HeroBackgroundSlideshow";

const TRAIN_HUBS_DATA = [
  {
    id: "dubai-metro-red",
    landmark: "Burj Khalifa & Dubai Mall",
    city: "Dubai, United Arab Emirates",
    image: "/hero-traveler-5.png",
    nearestStation: "Burj Khalifa / Dubai Mall Metro Station (Red Line)",
    majorHub: "Dubai Union & BurJuman Interchange",
    trainType: "Dubai Driverless Electric Metro (Red Line)",
    category: "Middle East Icons",
    ticketUsdMin: 1.5,
    ticketUsdMax: 12,
    frequency: "Every 3 – 4 minutes",
    safetyScore: "9.8 / 10",
    trainFeatures: ["Dedicated Women & Children Only Cars", "Gold Class Luxury Cabins", "24/7 CCTV & Security", "Air-Conditioned Footbridges"],
    femaleSafetyInsight: "Dubai Metro features dedicated Women & Children Cars operating on all trains with strict safety enforcement.",
    timetable: "First metro: 05:00 AM | Last metro: 00:00 AM (01:00 AM weekends)",
    travelTimeFromHub: "14 mins from Dubai Airport T3",
    bookingUrl: "https://www.rta.ae/wps/portal/rta/ae/public-transport/metro"
  },
  {
    id: "nyc-subway-statue",
    landmark: "Statue of Liberty",
    city: "New York City, USA",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=85",
    nearestStation: "South Ferry / Whitehall St Station (Subway 1, N, R, W)",
    majorHub: "Grand Central Terminal & NYC Penn Station",
    trainType: "NYC Subway Lines 1, 4, 5, N, R, W",
    category: "Americas & World",
    ticketUsdMin: 2.9,
    ticketUsdMax: 34,
    frequency: "Every 3 – 5 minutes (24/7 Service)",
    safetyScore: "9.1 / 10",
    trainFeatures: ["24-Hour Nonstop Service", "OMNY Contactless Fare", "NYPD Transit Patrols", "Emergency Help Points"],
    femaleSafetyInsight: "South Ferry terminal is modern, bright, and well-patrolled by NYPD Officers with direct ferry connections.",
    timetable: "24-Hour Nonstop Subway Service",
    travelTimeFromHub: "15 mins from Times Square",
    bookingUrl: "https://new.mta.info/"
  },
  {
    id: "agra-gatimaan",
    landmark: "Taj Mahal",
    city: "Agra, Uttar Pradesh, India",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=85",
    nearestStation: "Agra Cantt Railway Station (AGC)",
    majorHub: "New Delhi Railway Station (NDLS) / Hazrat Nizamuddin",
    trainType: "Gatimaan Express (160 km/h) & Vande Bharat Express",
    category: "Asian Railways",
    ticketUsdMin: 8,
    ticketUsdMax: 22,
    frequency: "14 Express Trains Daily from Delhi (1h 40m nonstop)",
    safetyScore: "9.2 / 10",
    trainFeatures: ["Reserved Female Quota (Ladies Coach)", "Onboard Train Hostesses", "Railway Protection Force (RPF)", "Complimentary Meals"],
    femaleSafetyInsight: "Gatimaan & Vande Bharat Express offer high-security AC coaches with train hostesses and RPF guards.",
    timetable: "Gatimaan Exp (12050): Departs Delhi 08:10 AM -> Arrives Agra 09:50 AM",
    travelTimeFromHub: "1 hour 40 minutes nonstop",
    bookingUrl: "https://www.irctc.co.in/nget/train-search"
  },
  {
    id: "jaipur-vande-bharat",
    landmark: "Hawa Mahal & Pink City",
    city: "Jaipur, Rajasthan, India",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=85",
    nearestStation: "Jaipur Junction Railway Station (JP)",
    majorHub: "New Delhi Railway Station (NDLS) & Ahmedabad (ADI)",
    trainType: "Ajmer Shatabdi & Vande Bharat Express",
    category: "Asian Railways",
    ticketUsdMin: 6,
    ticketUsdMax: 18,
    frequency: "20+ Daily Express Trains from Delhi (4 hours)",
    safetyScore: "9.3 / 10",
    trainFeatures: ["Clean AC Executive Class", "Prepaid Auto Rickshaw Counter", "RPF Safety Patrols", "Onboard Snacks"],
    femaleSafetyInsight: "Vande Bharat Express connecting Delhi to Jaipur offers clean executive chair cars and high security for female travelers.",
    timetable: "Vande Bharat (20978): Departs Delhi 06:10 AM -> Arrives Jaipur 10:05 AM",
    travelTimeFromHub: "3 hours 55 minutes",
    bookingUrl: "https://www.irctc.co.in/nget/train-search"
  },
  {
    id: "varanasi-vande-bharat",
    landmark: "Varanasi Ganga Ghats",
    city: "Varanasi, Uttar Pradesh, India",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=85",
    nearestStation: "Varanasi Junction (BSB) / Banaras Station (BSBS)",
    majorHub: "New Delhi (NDLS) & Howrah Kolkata (HWH)",
    trainType: "New Delhi - Varanasi Vande Bharat Express",
    category: "Asian Railways",
    ticketUsdMin: 7,
    ticketUsdMax: 24,
    frequency: "15+ Daily Trains connecting major metro hubs",
    safetyScore: "9.1 / 10",
    trainFeatures: ["Fastest 8-Hour Transit", "CCTV Monitored Coaches", "Onboard Meals Included", "Emergency Assistance"],
    femaleSafetyInsight: "The Vande Bharat Express allows fast, safe travel between New Delhi and Varanasi with dedicated security staff.",
    timetable: "Vande Bharat (22436): Departs Delhi 06:00 AM -> Arrives Varanasi 02:00 PM",
    travelTimeFromHub: "8 hours nonstop",
    bookingUrl: "https://www.irctc.co.in/nget/train-search"
  },
  {
    id: "goa-konkan-express",
    landmark: "Goa Beaches & Fort Aguada",
    city: "Goa, India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85",
    nearestStation: "Madgaon Junction (MAO) / Thivim Station (THVM)",
    majorHub: "Mumbai CSMT / Panvel & Bengaluru City",
    trainType: "Konkan Kanya Express & Tejas Express",
    category: "Asian Railways",
    ticketUsdMin: 9,
    ticketUsdMax: 28,
    frequency: "10+ Scenic Konkan Railway Trains daily",
    safetyScore: "9.5 / 10",
    trainFeatures: ["Panoramic Window Views", "Ladies Quota Reserved Seats", "RPF Escort Officers", "Bio-Toilets"],
    femaleSafetyInsight: "The Konkan Railway passes through lush mountain tunnels and coastal viaducts with strong security presence.",
    timetable: "Jan Shatabdi (12051): Departs Dadar 05:25 AM -> Arrives Madgaon 02:10 PM",
    travelTimeFromHub: "8 hours 45 mins",
    bookingUrl: "https://www.irctc.co.in/nget/train-search"
  },
  {
    id: "paris-rer-c",
    landmark: "Eiffel Tower",
    city: "Paris, France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=85",
    nearestStation: "Champ de Mars - Tour Eiffel Station (RER C)",
    majorHub: "Gare de Lyon & Gare du Nord (Paris)",
    trainType: "High-Speed TGV InOui & RER Metro Line C",
    category: "Europe Express & Metro",
    ticketUsdMin: 2.15,
    ticketUsdMax: 38,
    frequency: "Every 3 – 5 minutes",
    safetyScore: "9.4 / 10",
    trainFeatures: ["24/7 CCTV Surveillance", "RATP Security Patrols", "Emergency Call Boxes", "Direct Airport Connect"],
    femaleSafetyInsight: "RER Line C drops directly at the Eiffel Tower promenade. Clean, well-lit platforms with frequent security patrols.",
    timetable: "First train: 05:15 AM | Last train: 01:15 AM (02:15 AM weekends)",
    travelTimeFromHub: "12 mins from Gare de Lyon",
    bookingUrl: "https://www.sncf-connect.com/en-ch/"
  }
];

const Trains = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Train Hubs");
  const [activeModalHub, setActiveModalHub] = useState(null);
  const { currentCurrency, setCurrencyCode, currencies, formatAmount, formatRange } = useCurrency();

  const categories = [
    "All Train Hubs",
    "Middle East Icons",
    "Americas & World",
    "Asian Railways",
    "Europe Express & Metro",
  ];

  const filteredHubs = TRAIN_HUBS_DATA.filter((hub) => {
    const matchesCategory =
      selectedCategory === "All Train Hubs" || hub.category === selectedCategory;
    const matchesSearch =
      hub.landmark.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.nearestStation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.trainType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-ocean-500 selection:text-white overflow-hidden">
      <HeroBackgroundSlideshow overlayOpacity="bg-slate-950/85" />
      <div className="relative z-10">
        <Navbar />

        {/* HERO BANNER SECTION */}
        <section className="relative bg-gradient-to-b from-ocean-950 via-slate-900 to-slate-950 py-20 px-5 border-b border-white/10 overflow-hidden">
          <div className="mx-auto max-w-7xl relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md shadow-lg">
              <Train className="h-4 w-4 text-sky-400" />
              <span>Dedicated Railway & Train Transit Domain ({currentCurrency.code} {currentCurrency.symbol})</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Dubai, NYC, India & World{" "}
              <span className="bg-gradient-to-r from-sky-400 via-lagoon-300 to-emerald-400 bg-clip-text text-transparent">
                Train & Railway Hub
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Real-time Dubai Metro, NYC Subway, IRCTC Vande Bharat & European rail guides. Fares in {currentCurrency.name} ({currentCurrency.symbol}) and female safety ratings.
            </p>

            {/* CURRENCY SELECTOR PILLS */}
            <div className="flex items-center justify-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-400">Currency:</span>
              <div className="flex gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-white/15 backdrop-blur-md">
                {currencies.map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => setCurrencyCode(curr.code)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      currentCurrency.code === curr.code
                        ? "bg-gradient-to-r from-sky-500 to-lagoon-500 text-white shadow-md"
                        : "text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {curr.flag} {curr.code} ({curr.symbol})
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input Bar */}
            <div className="max-w-xl mx-auto relative pt-2">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by landmark, city, station (Dubai Metro, NYC Subway, Vande Bharat)..."
                  className="w-full rounded-2xl border border-white/20 bg-slate-900/90 pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-400 outline-none backdrop-blur-md transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 shadow-2xl"
                />
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-2xl px-4 py-2 text-xs font-bold transition-all duration-300 ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-sky-500 to-lagoon-500 text-white shadow-lg shadow-sky-500/30 scale-105"
                      : "bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* LIVE RAILWAY SAFETY MAP SECTION */}
        <section className="py-10 px-5 mx-auto max-w-7xl">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Compass className="h-5 w-5 text-sky-400 animate-spin-slow" />
              Live Train Station Safety Radar & Metro Map
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Interactive station coordinates, women's coach safety ratings, and police stations</p>
          </div>
          <LiveSafetyMap height="480px" initialLocationId="dubai-metro-red" />
        </section>

        {/* TRAIN HUBS & STATIONS GRID */}
        <section className="py-16 px-5 mx-auto max-w-7xl space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Train className="h-6 w-6 text-sky-400" /> Railway Stations & Fares ({currentCurrency.name})
              </h2>
              <p className="text-xs text-slate-400 mt-1">Showing {filteredHubs.length} verified train hubs</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHubs.map((hub) => (
              <div
                key={hub.id}
                className="group relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900 p-5 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-sky-400/50 flex flex-col justify-between"
              >
                <div>
                  {/* Photo Header */}
                  <div className="relative h-52 w-full overflow-hidden rounded-2xl">
                    <img
                      src={hub.image}
                      alt={hub.landmark}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                    {/* Safety Score Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-slate-950/80 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-emerald-400 border border-emerald-500/30">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Train Safety {hub.safetyScore}</span>
                    </div>

                    {/* Train Category Badge */}
                    <div className="absolute top-3 right-3 rounded-full bg-sky-500/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                      {hub.category}
                    </div>

                    {/* Bottom Destination Title */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="font-extrabold text-lg drop-shadow">{hub.landmark}</h3>
                      <p className="text-xs text-slate-300 flex items-center gap-1 truncate">
                        <MapPin className="h-3.5 w-3.5 text-ocean-400 flex-shrink-0" /> {hub.city}
                      </p>
                    </div>
                  </div>

                  {/* Content Information */}
                  <div className="pt-4 space-y-3">
                    {/* Station Name */}
                    <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-3 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-sky-300 tracking-wider flex items-center gap-1">
                        <Train className="h-3.5 w-3.5 text-sky-400" /> Nearest Station
                      </span>
                      <p className="text-xs font-bold text-white truncate">{hub.nearestStation}</p>
                    </div>

                    {/* Train Type & Speed */}
                    <div className="bg-white/5 rounded-xl p-2.5 space-y-0.5 border border-white/10 text-xs">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Train Lines</span>
                      <p className="font-semibold text-slate-200 truncate">{hub.trainType}</p>
                    </div>

                    {/* Dynamic Fare & Frequency Specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-white/10 space-y-0.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Ticket Fare ({currentCurrency.code})</span>
                        <p className="font-bold text-emerald-400 truncate">
                          {formatRange(hub.ticketUsdMin, hub.ticketUsdMax)}
                        </p>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-white/10 space-y-0.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Frequency</span>
                        <p className="font-bold text-white truncate">{hub.frequency}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Schedule Modal Button */}
                <div className="pt-4">
                  <button
                    onClick={() => setActiveModalHub(hub)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-600 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-sky-500 hover:to-lagoon-400 transition shadow-lg active:scale-95"
                  >
                    <Ticket className="h-4 w-4 text-white" /> View Schedule & Route Map <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRAIN DETAILS & ROUTE MAP MODAL */}
        {activeModalHub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-fadeUp">
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 bg-slate-900 p-6 sm:p-8 shadow-2xl space-y-6">
              {/* Close Button */}
              <button
                onClick={() => setActiveModalHub(null)}
                className="absolute right-5 top-5 h-9 w-9 flex items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Header Photo */}
              <div className="relative h-60 w-full overflow-hidden rounded-2xl">
                <img
                  src={activeModalHub.image}
                  alt={activeModalHub.landmark}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="text-xs font-bold text-sky-300 bg-sky-500/20 px-3 py-1 rounded-full border border-sky-500/30 uppercase tracking-wider">
                    {activeModalHub.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{activeModalHub.landmark} Railway Guide</h3>
                  <p className="text-sm text-slate-200 flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-ocean-400" /> {activeModalHub.city}
                  </p>
                </div>
              </div>

              {/* Station Specs Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-slate-950 p-4 space-y-1">
                  <span className="text-xs font-semibold text-sky-300 flex items-center gap-1.5">
                    <Train className="h-4 w-4" /> Nearest Train Station
                  </span>
                  <p className="text-sm font-bold text-white">{activeModalHub.nearestStation}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950 p-4 space-y-1">
                  <span className="text-xs font-semibold text-lagoon-300 flex items-center gap-1.5">
                    <Compass className="h-4 w-4" /> Major Railway Hub
                  </span>
                  <p className="text-sm font-bold text-white">{activeModalHub.majorHub}</p>
                </div>
              </div>

              {/* Timetable & Transit Time */}
              <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 space-y-2 text-xs">
                <span className="font-bold text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-sky-400" /> Train Timetable & Schedule
                </span>
                <p className="font-bold text-white">{activeModalHub.timetable}</p>
                <p className="text-slate-300">Transit Duration: <span className="font-bold text-emerald-400">{activeModalHub.travelTimeFromHub}</span></p>
              </div>

              {/* Safety & Amenities Features */}
              <div className="space-y-2">
                <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> Onboard Train Amenities & Safety Features
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {activeModalHub.trainFeatures.map((feat, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-slate-200 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Solo Female Safety Insight */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-1">
                <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> Solo Female Traveler Safety Rating ({activeModalHub.safetyScore})
                </span>
                <p className="text-xs text-emerald-200 leading-relaxed">{activeModalHub.femaleSafetyInsight}</p>
              </div>

              {/* Real-World Booking Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setActiveModalHub(null)}
                  className="w-1/2 rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-slate-300 hover:bg-white/10"
                >
                  Close Railway Guide
                </button>
                <a
                  href={activeModalHub.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-1/2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-sky-400 hover:to-lagoon-400 shadow-lg"
                >
                  Book Live Train Ticket <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </div>
  );
};

export default Trains;
