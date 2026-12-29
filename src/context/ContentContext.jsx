import { createContext, useContext, useEffect, useState } from "react";
import { getContent } from "../api";
import defaults from "../data/defaults";
const Ctx = createContext(null);
export const useContent = () => useContext(Ctx);
export function ContentProvider({ children }) {
  const [content, setContent] = useState(defaults);
  useEffect(() => { getContent().then((r) => r.data && setContent(Object.fromEntries(Object.entries(defaults).map(([k, d]) => {
    const saved = r.data[k] ?? d;
    return [k, Array.isArray(d) ? saved : { ...d, ...saved }]; // keeps newly added fields
  })))).catch(() => {}); }, []);
  return <Ctx.Provider value={{ content, setContent }}>{children}</Ctx.Provider>;
}