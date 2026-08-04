import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export const useTheme = () => useContext(ThemeContext);

export const THEMES = [
  { id: "ocean", name: "Ocean Blue", primary: "#1584f5", accent: "#0bbd90" },
  { id: "emerald", name: "Emerald Lagoon", primary: "#059669", accent: "#3b82f6" },
  { id: "violet", name: "Cyber Violet", primary: "#7c3aed", accent: "#06b6d4" },
  { id: "amber", name: "Sunset Amber", primary: "#d97706", accent: "#ec4899" },
];

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved !== null ? saved === "true" : true; // Default to dark mode for rich aesthetics
  });

  const [colorTheme, setColorThemeState] = useState(() => {
    return localStorage.getItem("colorTheme") || "ocean";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", colorTheme);
    localStorage.setItem("colorTheme", colorTheme);
  }, [colorTheme]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const setColorTheme = (themeId) => setColorThemeState(themeId);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, colorTheme, setColorTheme, THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
};
