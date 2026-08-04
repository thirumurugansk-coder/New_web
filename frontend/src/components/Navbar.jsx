import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, Menu, X, LogOut, User, Sun, Moon, Train, Plane, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useCurrency } from "../context/CurrencyContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { currencyCode, setCurrencyCode, currentCurrency, currencies } = useCurrency();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ocean-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 text-white">
          <Compass className="h-7 w-7 text-lagoon-400" />
          <span className="font-display text-lg font-bold tracking-tight">TourSafe AI</span>
        </Link>

        <div className="hidden items-center gap-5 md:flex">
          <Link to="/trains" className="flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white transition">
            <Train className="h-4 w-4 text-sky-400" /> Train Details
          </Link>

          <Link to="/flights" className="flex items-center gap-1.5 text-sm font-semibold text-ocean-300 hover:text-white transition">
            <Plane className="h-4 w-4 text-ocean-400" /> Flight Details
          </Link>

          {/* DYNAMIC CURRENCY SELECTOR DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setCurrencyDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95 shadow-sm"
              title="Change Currency"
            >
              <span>{currentCurrency.flag}</span>
              <span>{currentCurrency.code} ({currentCurrency.symbol})</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-300" />
            </button>

            {currencyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-white/15 bg-slate-900 p-2 shadow-2xl backdrop-blur-md z-50 animate-fadeUp">
                <span className="block px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Select Currency
                </span>
                <div className="space-y-1 pt-1">
                  {currencies.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => {
                        setCurrencyCode(curr.code);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        currencyCode === curr.code
                          ? "bg-ocean-500 text-white font-bold"
                          : "text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{curr.flag}</span>
                        <span>{curr.code}</span>
                      </span>
                      <span className="text-slate-400">{curr.symbol}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={toggleDarkMode}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-sky-300" />}
          </button>

          {!isAuthenticated ? (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-200 hover:text-white">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary">
                Get started
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="text-sm font-medium text-slate-200 hover:text-white">
                Dashboard
              </Link>
              <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white">
                {user?.profileImage ? (
                  <img src={user.profileImage} alt={user.name} className="h-6 w-6 rounded-full object-cover border border-white/40" />
                ) : (
                  <User className="h-4 w-4" />
                )}
                {user?.name?.split(" ")[0]}
              </Link>
              <button onClick={handleLogout} className="btn-secondary !border-white/20 !text-white !bg-white/5">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          )}
        </div>

        <button className="text-white md:hidden" onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-3 border-t border-white/10 bg-ocean-950 px-5 py-4 md:hidden">
          <div className="flex items-center justify-between py-1 border-b border-white/10 pb-3">
            <span className="text-xs text-slate-400 font-semibold">Currency:</span>
            <div className="flex gap-1.5 overflow-x-auto">
              {currencies.map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => {
                    setCurrencyCode(curr.code);
                    setOpen(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    currencyCode === curr.code ? "bg-ocean-500 text-white" : "bg-white/10 text-slate-300"
                  }`}
                >
                  {curr.flag} {curr.code}
                </button>
              ))}
            </div>
          </div>

          <Link to="/trains" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sky-300 font-semibold">
            <Train className="h-4 w-4" /> Train Details
          </Link>
          <Link to="/flights" onClick={() => setOpen(false)} className="flex items-center gap-2 text-ocean-300 font-semibold">
            <Plane className="h-4 w-4" /> Flight Details
          </Link>
          {!isAuthenticated ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="text-slate-200">
                Log in
              </Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary w-fit">
                Get started
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} className="text-slate-200">
                Dashboard
              </Link>
              <Link to="/profile" onClick={() => setOpen(false)} className="text-slate-200">
                Profile
              </Link>
              <button onClick={handleLogout} className="text-left text-red-400">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
