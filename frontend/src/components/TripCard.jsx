import React from "react";
import { CalendarDays, MapPin, Trash2 } from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=60";

const TripCard = ({ trip, onDelete }) => {
  const dateLabel = trip.travelDate
    ? new Date(trip.travelDate).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : "Date flexible";

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft transition hover:-translate-y-1 dark:bg-white/5 dark:border-white/10">
      <div className="h-40 w-full overflow-hidden">
        <img
          src={trip.image || FALLBACK_IMAGE}
          alt={trip.tripName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-slate-800 dark:text-white">{trip.tripName}</h4>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <MapPin className="h-4 w-4 text-ocean-500" /> {trip.destination}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
          <CalendarDays className="h-3.5 w-3.5" /> {dateLabel}
        </p>
        <button
          onClick={() => onDelete(trip._id)}
          className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-600"
        >
          <Trash2 className="h-3.5 w-3.5" /> Remove trip
        </button>
      </div>
    </div>
  );
};

export default TripCard;
