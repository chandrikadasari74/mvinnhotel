import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const today = () => new Date().toISOString().slice(0, 10);
const addDays = (d, n) => {
  const x = new Date(d + "T00:00:00");
  x.setDate(x.getDate() + n);
  return x.toISOString().slice(0, 10);
};

export function AppProvider({ children }) {
  // Theme (light / dark) - the first value is set in index.html before React loads
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "dark");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("site-theme", theme); } catch { /* ignore */ }
  }, [theme]);

  // Language (en / hi)
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "en"; } catch { return "en"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
  }, [lang]);
  // t({en, hi}) picks the text for the current language
  const t = useCallback((o) => (o && typeof o === "object" ? o[lang] || o.en : o), [lang]);

  // Booking search shared by the hero bar, sticky bar and rooms section
  const [booking, setBooking] = useState({ checkIn: "", checkOut: "", guests: 2 });
  const nights = useMemo(() => {
    if (!booking.checkIn || !booking.checkOut) return 0;
    return Math.round((new Date(booking.checkOut) - new Date(booking.checkIn)) / 864e5);
  }, [booking]);
  // Result of the last availability search: null | {loading, rooms:[{room_type, available}]}
  const [availability, setAvailability] = useState(null);

  const setDates = (patch) =>
    setBooking((b) => {
      const n = { ...b, ...patch };
      if (n.checkIn && (!n.checkOut || n.checkOut <= n.checkIn)) n.checkOut = addDays(n.checkIn, 1);
      return n;
    });

  const value = {
    theme, setTheme, lang, setLang, t,
    booking, setDates, nights, availability, setAvailability,
    minDate: today(), addDays,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}