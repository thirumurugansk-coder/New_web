import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plane,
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
  Luggage,
  Building2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LiveSafetyMap from "../components/LiveSafetyMap";
import { useCurrency } from "../context/CurrencyContext";
import HeroBackgroundSlideshow from "../components/HeroBackgroundSlideshow";

const FLIGHT_HUBS_DATA = [
  {
    id: "agra-delhi-del",
    landmark: "Taj Mahal",
    city: "Agra & New Delhi, India",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=85",
    airportName: "Indira Gandhi International Airport (DEL) / Agra Airport (AGR)",
    airportCode: "DEL / AGR",
    majorAirlines: "Air India, IndiGo, Vistara, Emirates, Singapore Airlines",
    category: "Asian Domestic & Intl",
    ticketUsdMin: 85,
    ticketUsdMax: 350,
    flightDuration: "Direct 2 hrs (Domestic) / 7–9 hrs (International)",
    airportTransit: "Delhi Airport Express Metro Line (19 mins to Central Station -> 1h40m Gatimaan Train to Taj)",
    safetyScore: "9.4 / 10",
    airportFeatures: ["Women's Help Desks & Security", "Prepaid Taxi Booths (Meru & BluSmart)", "24/7 Sleeping Pods", "Luggage Storage Vault"],
    femaleAirportSafety: "DEL Terminal 3 is rated world-class for female traveler safety, featuring dedicated CISF female security lines and BluSmart electric cabs.",
    recommendedAirlines: "IndiGo & Air India Express",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+DEL"
  },
  {
    id: "jaipur-jai",
    landmark: "Hawa Mahal & Pink City",
    city: "Jaipur, Rajasthan, India",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=85",
    airportName: "Jaipur International Airport (JAI)",
    airportCode: "JAI",
    majorAirlines: "IndiGo, Air India, SpiceJet, AirAsia, Etihad",
    category: "Asian Domestic & Intl",
    ticketUsdMin: 45,
    ticketUsdMax: 190,
    flightDuration: "Direct 55 mins (from Delhi) / 1 hr 45 mins (from Mumbai)",
    airportTransit: "Prepaid Airport Cab / Uber App (25 mins to Hawa Mahal City Center)",
    safetyScore: "9.3 / 10",
    airportFeatures: ["Rajasthani Handicraft Display", "Prepaid Taxi Desk", "Clean Waiting Lounges", "Free Wi-Fi"],
    femaleAirportSafety: "Compact, well-patrolled airport with authorized prepaid taxi counters right outside the arrivals hall.",
    recommendedAirlines: "IndiGo & Air India",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+JAI"
  },
  {
    id: "varanasi-vns",
    landmark: "Varanasi Ganga Ghats",
    city: "Varanasi, Uttar Pradesh, India",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=85",
    airportName: "Lal Bahadur Shastri International Airport (VNS)",
    airportCode: "VNS",
    majorAirlines: "IndiGo, Air India, Vistara, Akasa Air",
    category: "Asian Domestic & Intl",
    ticketUsdMin: 50,
    ticketUsdMax: 210,
    flightDuration: "Direct 1 hr 20 mins (from Delhi / Kolkata)",
    airportTransit: "Highway Airport Taxi (40 mins to Dashashwamedh Ghat)",
    safetyScore: "9.2 / 10",
    airportFeatures: ["Spiritual Art Lounge", "Official Airport Cabs", "CCTV Surveillance", "Free Wi-Fi"],
    femaleAirportSafety: "Modern terminal with helpful tourist help desks and verified airport taxi drivers.",
    recommendedAirlines: "IndiGo & Vistara",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+VNS"
  },
  {
    id: "goa-gox-goi",
    landmark: "Goa Beaches & Forts",
    city: "Goa, India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85",
    airportName: "Manohar International Airport Mopa (GOX) & Dabolim (GOI)",
    airportCode: "GOX / GOI",
    majorAirlines: "IndiGo, Air India, Qatar Airways, Oman Air, SpiceJet",
    category: "Asian Domestic & Intl",
    ticketUsdMin: 60,
    ticketUsdMax: 280,
    flightDuration: "Direct 1 hr 15 mins (from Mumbai / Bengaluru)",
    airportTransit: "Goa Miles App Taxi & Electric Airport Bus Service",
    safetyScore: "9.6 / 10",
    airportFeatures: ["24/7 Tourist Police Counter", "Electric Bus Shuttles", "Resort Transfer Desks", "Duty-Free Shopping"],
    femaleAirportSafety: "Both Goa airports have dedicated Goa Miles app taxi counters ensuring secure, metered fares for solo female travelers.",
    recommendedAirlines: "IndiGo & Air India Express",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+GOX"
  },
  {
    id: "kerala-cok",
    landmark: "Munnar Tea Gardens",
    city: "Munnar & Kochi, Kerala, India",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=85",
    airportName: "Cochin International Airport (COK)",
    airportCode: "COK",
    majorAirlines: "Air India, IndiGo, Emirates, Qatar Airways, Singapore Airlines",
    category: "Asian Domestic & Intl",
    ticketUsdMin: 55,
    ticketUsdMax: 260,
    flightDuration: "Direct 2 hrs (from Mumbai / Bengaluru)",
    airportTransit: "100% Solar-Powered Airport -> Prepaid Taxi (3.5 hrs scenic hill drive to Munnar)",
    safetyScore: "9.8 / 10",
    airportFeatures: ["100% Solar Powered Green Airport", "Family & Women Lounges", "Prepaid Taxi Counter", "Kerala Tourism Desk"],
    femaleAirportSafety: "Cochin Airport is renowned as one of India's safest airports, offering government-regulated prepaid taxis and tourist concierge services.",
    recommendedAirlines: "Air India & IndiGo",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+COK"
  },
  {
    id: "amritsar-atq",
    landmark: "Golden Temple Harmandir Sahib",
    city: "Amritsar, Punjab, India",
    image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=85",
    airportName: "Sri Guru Ram Dass Jee International Airport (ATQ)",
    airportCode: "ATQ",
    majorAirlines: "Air India, IndiGo, Qatar Airways, Air Canada, Singapore Airlines",
    category: "Asian Domestic & Intl",
    ticketUsdMin: 45,
    ticketUsdMax: 220,
    flightDuration: "Direct 1 hr 10 mins (from Delhi)",
    airportTransit: "Free Golden Temple Shuttle Bus & Prepaid Cabs (20 mins)",
    safetyScore: "9.6 / 10",
    airportFeatures: ["Free Golden Temple Shuttle", "Polite Tourist Security", "Modern AC Terminals", "Free Wi-Fi"],
    femaleAirportSafety: "ATQ airport offers complimentary bus services directly to the Golden Temple shrine.",
    recommendedAirlines: "Air India & IndiGo",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+ATQ"
  },
  {
    id: "paris-cdg",
    landmark: "Eiffel Tower",
    city: "Paris, France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=85",
    airportName: "Paris Charles de Gaulle Airport (CDG) & Orly (ORY)",
    airportCode: "CDG / ORY",
    majorAirlines: "Air France, Air India, Lufthansa, Emirates, Delta",
    category: "International Hubs",
    ticketUsdMin: 320,
    ticketUsdMax: 680,
    flightDuration: "Direct 8 hrs 45 mins (from Delhi / NYC)",
    airportTransit: "RER Line B Express Train / RoissyBus (35 mins to Paris center)",
    safetyScore: "9.5 / 10",
    airportFeatures: ["24/7 Women Safe Lounge", "Free High-Speed Airport Wi-Fi", "Official Prepaid Taxi Desk", "Nap Pods & Showers"],
    femaleAirportSafety: "CDG features dedicated security patrols, clear multilingual signage, and safe official taxi ranks outside Terminal 2E/2F.",
    recommendedAirlines: "Air France & Air India Direct Flights",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+CDG"
  },
  {
    id: "japan-hnd-nrt",
    landmark: "Mount Fuji & Pagoda",
    city: "Tokyo & Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=85",
    airportName: "Tokyo Haneda Airport (HND) & Narita Airport (NRT)",
    airportCode: "HND / NRT",
    majorAirlines: "ANA (All Nippon Airways), Japan Airlines (JAL), Singapore Airlines, United",
    category: "International Hubs",
    ticketUsdMin: 450,
    ticketUsdMax: 950,
    flightDuration: "Direct 7 hrs 30 mins",
    airportTransit: "Tokyo Monorail / Keikyu Line (13 mins from Haneda to Shinagawa Hub)",
    safetyScore: "9.9 / 10",
    airportFeatures: ["100% On-Time Flights", "Luggage Delivery to Hotel Service (Hands-Free Travel)", "Women Safe Capsule Hotels", "24/7 Convenience Stores"],
    femaleAirportSafety: "Haneda & Narita are rated the safest airports worldwide for solo female travelers, featuring luggage forwarding directly to your hotel.",
    recommendedAirlines: "ANA & Japan Airlines (JAL)",
    bookingUrl: "https://www.google.com/travel/flights?q=flights+to+HND"
  }
];

const Flights = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Airport Hubs");
  const [activeModalHub, setActiveModalHub] = useState(null);
  const { currentCurrency, setCurrencyCode, currencies, formatRange } = useCurrency();

  const categories = [
    "All Airport Hubs",
    "Asian Domestic & Intl",
    "International Hubs",
    "Island & Scenic Flights",
  ];

  const filteredHubs = FLIGHT_HUBS_DATA.filter((hub) => {
    const matchesCategory =
      selectedCategory === "All Airport Hubs" || hub.category === selectedCategory;
    const matchesSearch =
      hub.landmark.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.airportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.airportCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hub.majorAirlines.toLowerCase().includes(searchTerm.toLowerCase());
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
            <div className="inline-flex items-center gap-2 rounded-full border border-ocean-500/40 bg-ocean-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ocean-300 backdrop-blur-md shadow-lg">
              <Plane className="h-4 w-4 text-ocean-400" />
              <span>Dedicated Flight & Airport Transit Domain ({currentCurrency.code} {currentCurrency.symbol})</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              India & World Landmark{" "}
              <span className="bg-gradient-to-r from-ocean-400 via-lagoon-300 to-emerald-400 bg-clip-text text-transparent">
                Flight & Airport Hub
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Real-time airport guides for Delhi, Jaipur, Varanasi, Goa, Kochi, Amritsar & global cities. Flight fares in {currentCurrency.name} ({currentCurrency.symbol}) and female safety ratings.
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
                        ? "bg-gradient-to-r from-ocean-500 to-lagoon-500 text-white shadow-md"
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
                  placeholder="Search by airport code (DEL, JAI, VNS, GOX, COK, ATQ, CDG), city, airline, or landmark..."
                  className="w-full rounded-2xl border border-white/20 bg-slate-900/90 pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-400 outline-none backdrop-blur-md transition focus:border-ocean-400 focus:ring-2 focus:ring-ocean-400/30 shadow-2xl"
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
                      ? "bg-gradient-to-r from-ocean-500 to-lagoon-500 text-white shadow-lg shadow-ocean-500/30 scale-105"
                      : "bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* LIVE AIRPORT SAFETY MAP SECTION */}
        <section className="py-10 px-5 mx-auto max-w-7xl">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Compass className="h-5 w-5 text-ocean-400 animate-spin-slow" />
              Live International Airport Safety Radar & Transit Map
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-medium">Real-time airport safety ratings, transit footbridges, and 24/7 security hubs</p>
          </div>
          <LiveSafetyMap height="480px" initialLocationId="dubai-burj" />
        </section>

        {/* FLIGHT HUBS GRID */}
        <section className="py-16 px-5 mx-auto max-w-7xl space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Plane className="h-6 w-6 text-ocean-400" /> Airport Guides & Flight Fares ({currentCurrency.name})
              </h2>
              <p className="text-xs text-slate-400 mt-1">Showing {filteredHubs.length} verified airport hubs</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHubs.map((hub) => (
              <div
                key={hub.id}
                className="group relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/90 p-5 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-ocean-400/50 backdrop-blur-md flex flex-col justify-between"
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
                      <span>Airport Safety {hub.safetyScore}</span>
                    </div>

                    {/* Airport Code Badge */}
                    <div className="absolute top-3 right-3 rounded-full bg-ocean-500/90 backdrop-blur-md px-3 py-1 text-xs font-extrabold text-white uppercase tracking-widest shadow-md">
                      {hub.airportCode}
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
                    {/* Airport Name */}
                    <div className="rounded-2xl border border-ocean-500/30 bg-ocean-500/10 p-3 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-ocean-300 tracking-wider flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5 text-ocean-400" /> Nearest Airport
                      </span>
                      <p className="text-xs font-bold text-white truncate">{hub.airportName}</p>
                    </div>

                    {/* Major Airlines */}
                    <div className="bg-white/5 rounded-xl p-2.5 space-y-0.5 border border-white/10 text-xs">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Major Airlines</span>
                      <p className="font-semibold text-slate-200 truncate">{hub.majorAirlines}</p>
                    </div>

                    {/* Dynamic Fare & Duration Specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-white/10 space-y-0.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Est. Flight Fare ({currentCurrency.code})</span>
                        <p className="font-bold text-emerald-400 truncate">
                          {formatRange(hub.ticketUsdMin, hub.ticketUsdMax)}
                        </p>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-white/10 space-y-0.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Flight Duration</span>
                        <p className="font-bold text-white truncate">{hub.flightDuration.split("(")[0]}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Airport Guide Modal Button */}
                <div className="pt-4">
                  <button
                    onClick={() => setActiveModalHub(hub)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-ocean-600 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-ocean-500 hover:to-lagoon-400 transition shadow-lg active:scale-95"
                  >
                    <Plane className="h-4 w-4 text-white" /> View Airport & Flight Details <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FLIGHT DETAILS & AIRPORT TRANSIT MODAL */}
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
                  <span className="text-xs font-bold text-ocean-300 bg-ocean-500/20 px-3 py-1 rounded-full border border-ocean-500/30 uppercase tracking-wider">
                    Airport Code: {activeModalHub.airportCode}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{activeModalHub.landmark} Flight Guide</h3>
                  <p className="text-sm text-slate-200 flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-ocean-400" /> {activeModalHub.city}
                  </p>
                </div>
              </div>

              {/* Airport Specs Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-slate-950 p-4 space-y-1">
                  <span className="text-xs font-semibold text-ocean-300 flex items-center gap-1.5">
                    <Building2 className="h-4 w-4" /> Airport Name
                  </span>
                  <p className="text-sm font-bold text-white">{activeModalHub.airportName}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950 p-4 space-y-1">
                  <span className="text-xs font-semibold text-lagoon-300 flex items-center gap-1.5">
                    <Plane className="h-4 w-4" /> Major Airlines
                  </span>
                  <p className="text-sm font-bold text-white">{activeModalHub.majorAirlines}</p>
                </div>
              </div>

              {/* Airport to Landmark Transit */}
              <div className="rounded-2xl border border-ocean-500/30 bg-ocean-500/10 p-4 space-y-2 text-xs">
                <span className="font-bold text-ocean-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Luggage className="h-4 w-4 text-ocean-400" /> Airport-to-Landmark Transit & Shuttle
                </span>
                <p className="font-bold text-white">{activeModalHub.airportTransit}</p>
                <p className="text-slate-300">Flight Duration: <span className="font-bold text-emerald-400">{activeModalHub.flightDuration}</span></p>
              </div>

              {/* Airport Features & Amenities */}
              <div className="space-y-2">
                <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> Airport Amenities & Female Traveler Features
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {activeModalHub.airportFeatures.map((feat, idx) => (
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
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> Solo Female Airport Safety Rating ({activeModalHub.safetyScore})
                </span>
                <p className="text-xs text-emerald-200 leading-relaxed">{activeModalHub.femaleAirportSafety}</p>
              </div>

              {/* Real-World Live Flight Booking Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setActiveModalHub(null)}
                  className="w-1/2 rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-slate-300 hover:bg-white/10"
                >
                  Close Flight Guide
                </button>
                <a
                  href={activeModalHub.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-1/2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-ocean-500 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-ocean-400 hover:to-lagoon-400 shadow-lg"
                >
                  Book Live Flight Ticket <ExternalLink className="h-4 w-4" />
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

export default Flights;
