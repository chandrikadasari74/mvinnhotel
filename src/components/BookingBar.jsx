import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { UI } from "../data/oldContent";
import { checkAvailability } from "../api";
import Icon from "./Icon";

// Runs the search: stores the dates, asks the API (if it answers) and scrolls to Rooms.
export function useSearch() {
  const { booking, t, setAvailability } = useApp();
  const navigate = useNavigate();
  return async (setMsg) => {
    if (!booking.checkIn || !booking.checkOut) { setMsg?.(t(UI.pickDates)); return; }
    if (booking.checkOut <= booking.checkIn) { setMsg?.(t(UI.badDates)); return; }
    setMsg?.("");
    setAvailability({ loading: true, rooms: [] });
    navigate("/services/hotel");
    try {
      const r = await checkAvailability(booking.checkIn, booking.checkOut);
      setAvailability({ loading: false, rooms: Array.isArray(r.rooms) ? r.rooms : [] });
    } catch {
      // API not reachable: still show the dates and let the guest book on WhatsApp
      setAvailability({ loading: false, rooms: [] });
    }
  };
}

// Shared date / guest fields. `compact` is used by the sticky bar.
export default function BookingBar({ compact = false }) {
  const { t, booking, setDates, minDate, addDays } = useApp();
  const search = useSearch();
  const [msg, setMsg] = useState("");
  const id = compact ? "s" : "h";
  return (
    <form className={`booking ${compact ? "compact" : ""}`} onSubmit={(e) => { e.preventDefault(); search(setMsg); }} aria-label={t(UI.checkAvail)}>
      <label htmlFor={`${id}-in`}>
        <span><Icon name="cal" size={14} /> {t(UI.checkIn)}</span>
        <input id={`${id}-in`} type="date" min={minDate} value={booking.checkIn} onChange={(e) => setDates({ checkIn: e.target.value })} />
      </label>
      <label htmlFor={`${id}-out`}>
        <span><Icon name="cal" size={14} /> {t(UI.checkOut)}</span>
        <input id={`${id}-out`} type="date" min={booking.checkIn ? addDays(booking.checkIn, 1) : minDate} value={booking.checkOut} onChange={(e) => setDates({ checkOut: e.target.value })} />
      </label>
      <label htmlFor={`${id}-g`}>
        <span><Icon name="users" size={14} /> {t(UI.guests)}</span>
        <select id={`${id}-g`} value={booking.guests} onChange={(e) => setDates({ guests: Number(e.target.value) })}>
          {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n === 1 ? t(UI.guest1) : `${n} ${t(UI.guestN)}`}</option>)}
        </select>
      </label>
      <button className="btn btn-gold" type="submit">{t(UI.checkAvail)}</button>
      {msg && <p className="booking-msg" role="alert">{msg}</p>}
    </form>
  );
}
