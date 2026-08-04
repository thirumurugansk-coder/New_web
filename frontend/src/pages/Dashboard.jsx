import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPinned, Compass, Sparkles, UserRound, Settings, ArrowRight, Luggage, ShieldAlert } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import LiveSafetyMap from "../components/LiveSafetyMap";
import { useAuth } from "../context/AuthContext";
import { getSavedTrips } from "../services/tripService";
import { getPreferences } from "../services/preferenceService";

const quickLinks = [
  { to: "/saved-trips", label: "Saved Trips", icon: MapPinned, color: "bg-ocean-100 text-ocean-700 dark:bg-ocean-800 dark:text-lagoon-300" },
  { to: "/profile", label: "My Profile", icon: UserRound, color: "bg-lagoon-100 text-lagoon-700 dark:bg-lagoon-900 dark:text-lagoon-300" },
  { to: "/settings", label: "Settings", icon: Settings, color: "bg-sand-100 text-sand-700 dark:bg-sand-900/40 dark:text-sand-300" },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState([]);
  const [prefs, setPrefs] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [tripsData, prefsData] = await Promise.all([getSavedTrips(), getPreferences()]);
        setTrips(tripsData.trips || []);
        setPrefs(prefsData.preferences);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <DashboardLayout><LoadingSpinner label="Loading your dashboard..." /></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="mb-8 animate-fadeUp">
        <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-slate-500 dark:text-slate-400">Here's what's happening with your travel plans & real-time safety radar.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ocean-100 text-ocean-700 dark:bg-ocean-800 dark:text-lagoon-300">
            <Luggage className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{trips.length}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Saved trips</p>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lagoon-100 text-lagoon-700 dark:bg-lagoon-900 dark:text-lagoon-300">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-800 dark:text-white">{prefs?.adventureLevel || "Not set"}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Adventure level</p>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sand-100 text-sand-700 dark:bg-sand-900/40 dark:text-sand-300">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-800 dark:text-white">{prefs?.destinationType || "Not set"}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Favourite destination type</p>
          </div>
        </div>
      </div>

      {/* LIVE SAFETY MAP WIDGET */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-emerald-500 animate-pulse" />
            Live Global Safety & GPS Location Map
          </h2>
          <span className="text-xs font-semibold text-slate-400">Click markers for real-time safety scores</span>
        </div>
        <LiveSafetyMap height="520px" initialLocationId="dubai-burj" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h3 className="mb-4 font-semibold text-slate-800 dark:text-white">Recent activity</h3>
          {trips.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No activity yet — save your first trip to see it here.
            </p>
          ) : (
            <ul className="space-y-3">
              {trips.slice(0, 5).map((trip) => (
                <li key={trip._id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 dark:border-white/10">
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{trip.tripName}</p>
                    <p className="text-xs text-slate-400">{trip.destination}</p>
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(trip.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h3 className="mb-4 font-semibold text-slate-800 dark:text-white">Quick navigation</h3>
          <div className="space-y-3">
            {quickLinks.map(({ to, label, icon: Icon, color }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center justify-between rounded-xl border border-slate-100 p-3 transition hover:border-ocean-200 hover:bg-ocean-50 dark:border-white/10 dark:hover:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}`}>
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate-300" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
