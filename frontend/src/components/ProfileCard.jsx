import React from "react";
import { MapPin, Phone, Mail, User } from "lucide-react";

const ProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="card flex flex-col items-center text-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-ocean-100 bg-ocean-50 dark:border-ocean-800">
        {user.profileImage ? (
          <img src={user.profileImage} alt={user.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-ocean-600">
            {user.name?.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-800 dark:text-white">{user.name}</h3>
      {user.googleId && (
        <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-ocean-50 border border-ocean-200 px-3 py-0.5 text-xs font-semibold text-ocean-700 dark:bg-ocean-900/40 dark:border-white/10 dark:text-lagoon-300">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.23 0 10.06 0 12s.47 3.77 1.29 5.41l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
          Google Connected
        </span>
      )}
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{user.bio || "No bio added yet"}</p>

      <div className="mt-4 w-full space-y-2 text-left text-sm text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-ocean-500" /> {user.email}
        </div>
        {user.phone && (
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-ocean-500" /> {user.phone}
          </div>
        )}
        {user.country && (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-ocean-500" /> {user.country}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
