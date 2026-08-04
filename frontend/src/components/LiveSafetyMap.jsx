import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  ShieldCheck,
  AlertTriangle,
  MapPin,
  Compass,
  Layers,
  Search,
  Navigation,
  PhoneCall,
  Train,
  Plane,
  Building2,
  Sparkles,
  Zap,
  Info,
  Maximize2,
  RefreshCw,
} from "lucide-react";

// Curated Global Safe Locations with Coordinates & Safety Data
export const GLOBAL_SAFETY_LOCATIONS = [
  {
    id: "dubai-burj",
    name: "Burj Khalifa & Downtown Dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    lat: 25.1972,
    lng: 55.2744,
    safetyScore: 9.8,
    status: "Very Safe",
    riskLevel: "Low",
    femaleSafety: "9.9 / 10",
    nightSafety: "9.7 / 10",
    crowdDensity: "Moderate",
    nearestPolice: "Bur Dubai Police Station (1.2 km)",
    nearestHospital: "Mediclinic City Hospital (2.5 km)",
    emergencyContact: "999 (Dubai Police) / 998 (Ambulance)",
    safeHubs: ["Dubai Metro Red Line (Burj Khalifa Station)", "Dubai Mall Taxi Hub"],
    safetyTips: ["24/7 CCTV surveillance", "Dedicated women & children metro cars"],
    category: "Safe Hub",
  },
  {
    id: "nyc-times-square",
    name: "Times Square & Midtown Manhattan",
    city: "New York City",
    country: "USA",
    lat: 40.758,
    lng: -73.9855,
    safetyScore: 9.1,
    status: "Safe",
    riskLevel: "Low",
    femaleSafety: "9.0 / 10",
    nightSafety: "8.8 / 10",
    crowdDensity: "High",
    nearestPolice: "NYPD Midtown South Precinct (0.4 km)",
    nearestHospital: "Mount Sinai West Hospital (1.5 km)",
    emergencyContact: "911 (NYPD Emergency)",
    safeHubs: ["Times Square 42nd St Subway (Lines 1,2,3,7,N,Q,R,W)", "Port Authority Terminal"],
    safetyTips: ["High NYPD foot patrol", "Stay alert in dense crowds after 1:00 AM"],
    category: "Safe Hub",
  },
  {
    id: "paris-eiffel",
    name: "Eiffel Tower & Champ de Mars",
    city: "Paris",
    country: "France",
    lat: 48.8584,
    lng: 2.2945,
    safetyScore: 8.9,
    status: "Moderate",
    riskLevel: "Moderate",
    femaleSafety: "8.8 / 10",
    nightSafety: "8.3 / 10",
    crowdDensity: "High",
    nearestPolice: "Commissariat de Police 7e Arrondissement (0.8 km)",
    nearestHospital: "Hôpital Necker-Enfants Malades (2.1 km)",
    emergencyContact: "112 (European Emergency) / 17 (French Police)",
    safeHubs: ["RER C Champ de Mars-Tour Eiffel Station", "Bir-Hakeim Metro Line 6"],
    safetyTips: ["Watch for pickpockets in crowded lawns", "Use official G7 taxis at night"],
    category: "Tourist Hub",
  },
  {
    id: "delhi-red-fort",
    name: "Red Fort & Old Delhi Heritage Zone",
    city: "New Delhi",
    country: "India",
    lat: 28.6562,
    lng: 77.241,
    safetyScore: 8.2,
    status: "Moderate",
    riskLevel: "Moderate",
    femaleSafety: "7.9 / 10",
    nightSafety: "7.2 / 10",
    crowdDensity: "Very High",
    nearestPolice: "Kotwali Police Station Old Delhi (0.5 km)",
    nearestHospital: "LNJP Hospital Delhi (1.8 km)",
    emergencyContact: "112 (National Emergency) / 1091 (Women Helpline)",
    safeHubs: ["Lal Qila Metro Station (Violet Line)", "Chandni Chowk Metro Station (Yellow Line)"],
    safetyTips: ["Use Pink Metro Coaches (Women Only)", "Prefer cab services after 9:00 PM"],
    category: "Cultural Hub",
  },
  {
    id: "agra-taj",
    name: "Taj Mahal Complex & Eastern Gate",
    city: "Agra",
    country: "India",
    lat: 27.1751,
    lng: 78.0421,
    safetyScore: 9.2,
    status: "Very Safe",
    riskLevel: "Low",
    femaleSafety: "9.1 / 10",
    nightSafety: "8.5 / 10",
    crowdDensity: "High",
    nearestPolice: "Tourist Police Station Taj Ganj (0.4 km)",
    nearestHospital: "SN Medical College Agra (3.0 km)",
    emergencyContact: "112 / 1091 (Tourist Police Patrol)",
    safeHubs: ["Agra Cantt Railway Station (AGC - Gatimaan Exp)", "Electric Shuttle Bus Hub"],
    safetyTips: ["Dedicated Tourist Police presence", "Use authorized electric golf carts inside complex"],
    category: "Safe Hub",
  },
  {
    id: "tokyo-shinjuku",
    name: "Shinjuku Station & Shibuya Crossing",
    city: "Tokyo",
    country: "Japan",
    lat: 35.6905,
    lng: 139.6995,
    safetyScore: 9.9,
    status: "Ultra Safe",
    riskLevel: "Low",
    femaleSafety: "9.9 / 10",
    nightSafety: "9.8 / 10",
    crowdDensity: "High",
    nearestPolice: "Shinjuku Koban Police Box (0.1 km)",
    nearestHospital: "Tokyo Medical University Hospital (1.0 km)",
    emergencyContact: "110 (Police) / 119 (Ambulance)",
    safeHubs: ["JR Shinjuku Station (Yamanote Line)", "Keio & Odakyu Lines"],
    safetyTips: ["Women-only train cars available during peak hours", "Zero crime tolerance"],
    category: "Safe Hub",
  },
  {
    id: "london-eye",
    name: "London Eye & South Bank",
    city: "London",
    country: "United Kingdom",
    lat: 51.5033,
    lng: -0.1195,
    safetyScore: 9.4,
    status: "Very Safe",
    riskLevel: "Low",
    femaleSafety: "9.4 / 10",
    nightSafety: "9.0 / 10",
    crowdDensity: "Moderate",
    nearestPolice: "Metropolitan Police Waterloo Hub (0.3 km)",
    nearestHospital: "St Thomas' Hospital London (0.4 km)",
    emergencyContact: "999 (UK Emergency) / 101 (Non-Emergency)",
    safeHubs: ["Waterloo Underground Station (Jubilee/Northern Lines)", "Westminster Station"],
    safetyTips: ["High CCTV coverage", "St Thomas' Hospital directly adjacent"],
    category: "Safe Hub",
  },
];

const LiveSafetyMap = ({
  height = "550px",
  initialLocationId = "dubai-burj",
  showControls = true,
  className = "",
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  const [selectedLocation, setSelectedLocation] = useState(
    GLOBAL_SAFETY_LOCATIONS.find((l) => l.id === initialLocationId) || GLOBAL_SAFETY_LOCATIONS[0]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [mapTileStyle, setMapTileStyle] = useState("dark"); // "dark" | "street"
  const [activeFilter, setActiveFilter] = useState("all"); // "all" | "safe" | "moderate"
  const [userLocation, setUserLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);

  // Custom Map Tile URLs
  const TILE_URLS = {
    dark: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    street: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [selectedLocation.lat, selectedLocation.lng],
        zoom: 13,
        zoomControl: false,
      });

      L.control.zoom({ position: "bottomright" }).addTo(map);

      const tileLayer = L.tileLayer(TILE_URLS[mapTileStyle], {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
      mapInstanceRef.current.tileLayer = tileLayer;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update Tile Layer
  useEffect(() => {
    if (mapInstanceRef.current && mapInstanceRef.current.tileLayer) {
      mapInstanceRef.current.tileLayer.setUrl(TILE_URLS[mapTileStyle]);
    }
  }, [mapTileStyle]);

  // Render Map Markers & Safety Radii
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const filteredLocations = GLOBAL_SAFETY_LOCATIONS.filter((loc) => {
      if (activeFilter === "safe") return loc.safetyScore >= 9.0;
      if (activeFilter === "moderate") return loc.safetyScore < 9.0;
      return true;
    });

    filteredLocations.forEach((loc) => {
      const isSelected = selectedLocation?.id === loc.id;
      const isHighSafety = loc.safetyScore >= 9.0;

      const markerBg = isHighSafety ? "#10b981" : "#f59e0b";
      const badgeText = loc.safetyScore.toFixed(1);

      // Custom HTML Marker with Pulse Animation
      const customIcon = L.divIcon({
        className: "custom-leaflet-marker",
        html: `
          <div style="
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: ${isSelected ? "44px" : "36px"};
            height: ${isSelected ? "44px" : "36px"};
            background: ${markerBg};
            color: #ffffff;
            border-radius: 50%;
            border: 3px solid #ffffff;
            box-shadow: 0 4px 15px rgba(0,0,0,0.4);
            cursor: pointer;
            transition: all 0.3s ease;
            transform: scale(${isSelected ? "1.15" : "1"});
          ">
            <span style="font-weight: 800; font-size: ${isSelected ? "13px" : "11px"};">${badgeText}</span>
            ${
              isSelected
                ? `<div style="
                    position: absolute;
                    inset: -8px;
                    border-radius: 50%;
                    border: 2px solid ${markerBg};
                    animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                    opacity: 0.75;
                  "></div>`
                : ""
            }
          </div>
        `,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: customIcon }).addTo(map);

      // Safety Circle Radius Overlay around location
      const circle = L.circle([loc.lat, loc.lng], {
        color: markerBg,
        fillColor: markerBg,
        fillOpacity: isSelected ? 0.18 : 0.08,
        radius: 1200,
      }).addTo(map);

      marker.on("click", () => {
        setSelectedLocation(loc);
        map.flyTo([loc.lat, loc.lng], 14, { duration: 1.2 });
      });

      markersRef.current.push(marker, circle);
    });

    if (userLocation) {
      const userIcon = L.divIcon({
        className: "user-gps-marker",
        html: `
          <div style="
            width: 20px;
            height: 20px;
            background: #3b82f6;
            border: 3px solid #ffffff;
            border-radius: 50%;
            box-shadow: 0 0 15px #3b82f6;
          "></div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });
      const userMarker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(map);
      markersRef.current.push(userMarker);
    }
  }, [selectedLocation, activeFilter, userLocation]);

  // Handle Search Input Selection
  const handleSelectSearched = (loc) => {
    setSelectedLocation(loc);
    setSearchQuery("");
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([loc.lat, loc.lng], 14, { duration: 1.2 });
    }
  };

  // GPS User Location Handler
  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const userLoc = { lat: latitude, lng: longitude };
        setUserLocation(userLoc);
        setIsLocating(false);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([latitude, longitude], 14, { duration: 1.2 });
        }
      },
      () => {
        setIsLocating(false);
        alert("Unable to retrieve your location");
      }
    );
  };

  const filteredSearchResults = searchQuery.trim()
    ? GLOBAL_SAFETY_LOCATIONS.filter(
        (loc) =>
          loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          loc.country.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-2xl dark:border-white/10 ${className}`}>
      {/* MAP HEADER / CONTROLS */}
      {showControls && (
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/90 px-5 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ocean-500/20 text-ocean-400">
              <Compass className="h-4 w-4 animate-spin-slow" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold tracking-tight text-white flex items-center gap-2">
                Live AI Safety Radar Map
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span> Live Radar Active
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">Real-time GPS safe zones & emergency assistance hubs</p>
            </div>
          </div>

          {/* SEARCH BAR & FILTER OPTIONS */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search city or landmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 rounded-xl border border-white/15 bg-white/10 pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition sm:w-60"
              />
              {filteredSearchResults.length > 0 && (
                <div className="absolute right-0 top-full mt-1.5 w-64 rounded-2xl border border-white/15 bg-slate-900 p-2 shadow-2xl backdrop-blur-md z-30">
                  {filteredSearchResults.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleSelectSearched(loc)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition hover:bg-white/10"
                    >
                      <div>
                        <p className="font-semibold text-white">{loc.name}</p>
                        <p className="text-[10px] text-slate-400">{loc.city}, {loc.country}</p>
                      </div>
                      <span className="rounded-lg bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                        {loc.safetyScore}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center rounded-xl bg-white/10 p-1 border border-white/10">
              <button
                onClick={() => setActiveFilter("all")}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  activeFilter === "all" ? "bg-ocean-600 text-white shadow-sm" : "text-slate-300 hover:text-white"
                }`}
              >
                All Hubs
              </button>
              <button
                onClick={() => setActiveFilter("safe")}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  activeFilter === "safe" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-300 hover:text-white"
                }`}
              >
                Safe (9+)
              </button>
              <button
                onClick={() => setActiveFilter("moderate")}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  activeFilter === "moderate" ? "bg-amber-600 text-white shadow-sm" : "text-slate-300 hover:text-white"
                }`}
              >
                Moderate
              </button>
            </div>

            {/* Map Style Toggle */}
            <button
              onClick={() => setMapTileStyle((s) => (s === "dark" ? "street" : "dark"))}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition active:scale-95"
            >
              <Layers className="h-3.5 w-3.5 text-ocean-400" />
              <span>{mapTileStyle === "dark" ? "Street Map" : "Voyager Map"}</span>
            </button>

            {/* GPS Locate Button */}
            <button
              onClick={handleLocateUser}
              disabled={isLocating}
              className="flex items-center gap-1.5 rounded-xl bg-ocean-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-ocean-500 transition active:scale-95 disabled:opacity-50"
            >
              <Navigation className={`h-3.5 w-3.5 ${isLocating ? "animate-spin" : ""}`} />
              <span>{isLocating ? "Locating..." : "My GPS"}</span>
            </button>
          </div>
        </div>
      )}

      {/* LEAFLET CONTAINER */}
      <div className="relative">
        <div ref={mapContainerRef} style={{ height }} className="w-full z-10" />

        {/* OVERLAY SAFETY PANEL FOR SELECTED LOCATION */}
        {selectedLocation && (
          <div className="absolute bottom-4 left-4 right-4 z-20 max-w-xl animate-fadeUp rounded-2xl border border-white/20 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-md text-white sm:left-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-black shadow-lg ${
                    selectedLocation.safetyScore >= 9.0
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-amber-500 text-slate-950"
                  }`}
                >
                  {selectedLocation.safetyScore}
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white flex items-center gap-2">
                    {selectedLocation.name}
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                      {selectedLocation.category}
                    </span>
                  </h4>
                  <p className="flex items-center gap-1 text-xs text-slate-300">
                    <MapPin className="h-3 w-3 text-ocean-400" />
                    {selectedLocation.city}, {selectedLocation.country}
                  </p>
                </div>
              </div>

              <a
                href={`tel:${selectedLocation.emergencyContact.split(" ")[0]}`}
                className="flex items-center gap-1.5 rounded-xl bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-400 border border-red-500/30 hover:bg-red-500/30 transition"
              >
                <PhoneCall className="h-3.5 w-3.5" /> SOS Helpline
              </a>
            </div>

            {/* SAFETY METRICS GRID */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 border-t border-white/10 pt-3">
              <div className="rounded-xl bg-white/5 p-2 border border-white/5">
                <span className="block text-[10px] font-semibold text-slate-400">Female Safety</span>
                <span className="text-xs font-bold text-emerald-400">{selectedLocation.femaleSafety}</span>
              </div>
              <div className="rounded-xl bg-white/5 p-2 border border-white/5">
                <span className="block text-[10px] font-semibold text-slate-400">Night Safety Index</span>
                <span className="text-xs font-bold text-sky-400">{selectedLocation.nightSafety}</span>
              </div>
              <div className="rounded-xl bg-white/5 p-2 border border-white/5">
                <span className="block text-[10px] font-semibold text-slate-400">Nearest Police</span>
                <span className="text-[11px] font-semibold text-slate-200 truncate block" title={selectedLocation.nearestPolice}>
                  {selectedLocation.nearestPolice}
                </span>
              </div>
              <div className="rounded-xl bg-white/5 p-2 border border-white/5">
                <span className="block text-[10px] font-semibold text-slate-400">Nearest Hospital</span>
                <span className="text-[11px] font-semibold text-slate-200 truncate block" title={selectedLocation.nearestHospital}>
                  {selectedLocation.nearestHospital}
                </span>
              </div>
            </div>

            {/* SAFE HUBS & TIPS */}
            <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-slate-300">
              <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" /> {selectedLocation.safetyTips[0]}
              </span>
              <span className="text-[10px] text-slate-400">Hub: {selectedLocation.safeHubs[0]}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveSafetyMap;
