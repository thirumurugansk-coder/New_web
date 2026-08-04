import React, { createContext, useContext, useState, useEffect } from "react";

export const DEFAULT_CURRENCIES = {
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", rate: 85.5, locale: "en-IN", flag: "🇮🇳" },
  USD: { code: "USD", symbol: "$", name: "US Dollar", rate: 1, locale: "en-US", flag: "🇺🇸" },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rate: 0.92, locale: "de-DE", flag: "🇪🇺" },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rate: 0.78, locale: "en-GB", flag: "🇬🇧" },
  JPY: { code: "JPY", symbol: "¥", name: "Japanese Yen", rate: 155, locale: "ja-JP", flag: "🇯🇵" },
};

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currencyCode, setCurrencyCode] = useState(() => {
    return localStorage.getItem("user_currency") || "INR";
  });

  const [rates, setRates] = useState(DEFAULT_CURRENCIES);

  // Real-world Live Exchange Rate Fetching from open.er-api.com
  useEffect(() => {
    const fetchLiveRates = async () => {
      try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (res.ok) {
          const data = await res.json();
          if (data && data.rates) {
            setRates((prev) => ({
              INR: { ...prev.INR, rate: data.rates.INR || prev.INR.rate },
              USD: { ...prev.USD, rate: 1 },
              EUR: { ...prev.EUR, rate: data.rates.EUR || prev.EUR.rate },
              GBP: { ...prev.GBP, rate: data.rates.GBP || prev.GBP.rate },
              JPY: { ...prev.JPY, rate: data.rates.JPY || prev.JPY.rate },
            }));
          }
        }
      } catch (err) {
        console.warn("Using offline fallback exchange rates:", err.message);
      }
    };

    fetchLiveRates();
  }, []);

  useEffect(() => {
    localStorage.setItem("user_currency", currencyCode);
  }, [currencyCode]);

  const currentCurrency = rates[currencyCode] || rates.INR;

  // Converts a base USD numeric amount into selected currency string
  const formatAmount = (usdAmount) => {
    if (usdAmount === undefined || usdAmount === null || isNaN(usdAmount)) return "";
    const converted = Math.round(usdAmount * currentCurrency.rate);
    return `${currentCurrency.symbol}${converted.toLocaleString(currentCurrency.locale)}`;
  };

  // Converts USD min and max into a range string e.g. "₹98,325 – ₹1,36,800"
  const formatRange = (usdMin, usdMax) => {
    const minVal = Math.round(usdMin * currentCurrency.rate);
    const maxVal = Math.round(usdMax * currentCurrency.rate);
    return `${currentCurrency.symbol}${minVal.toLocaleString(currentCurrency.locale)} – ${currentCurrency.symbol}${maxVal.toLocaleString(currentCurrency.locale)}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currencyCode,
        setCurrencyCode,
        currentCurrency,
        formatAmount,
        formatRange,
        currencies: Object.values(rates),
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};
