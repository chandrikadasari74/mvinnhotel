// ---------------------------------------------------------------
// ALL hotel details in one place. Edit the values below only.
// Values that still look like "0000" or "Your hotel ..." are the
// placeholders from your old site - replace them with real details.
// ---------------------------------------------------------------
export const SITE = {
  name: "M Vinn Hotel",
  shortName: "MVinn",
  url: "https://mvinnhotel.in",

  phone: "+910000000000",          // used for tel: links (no spaces)
  phoneDisplay: "+91 00000 00000", // shown on the page
  whatsapp: "910000000000",        // country code + number, no + or spaces
  email: "info@mvinnhotel.in",

  address: "Your hotel address here",
  city: "",                        // e.g. "Visakhapatnam"
  state: "",                       // e.g. "Andhra Pradesh"
  postalCode: "",
  mapQuery: "M Vinn Hotel",        // text Google Maps searches for (address works best)

  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",

  // Social icons show only when a link is filled in.
  social: { facebook: "", instagram: "", youtube: "" },

  // Counters in the About section. "00+" stays 00 until you set a real number.
  stats: { rooms: "00+", guests: "00+", dishes: "00+" },
};

// A value is "filled" when it is not one of the old placeholders.
export const filled = (v) => !!v && !/0{5,}|Your hotel/i.test(String(v));

export const telLink = `tel:${SITE.phone}`;
export const waLink = (text = "") =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE.mapQuery
)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  SITE.mapQuery
)}&output=embed`;
