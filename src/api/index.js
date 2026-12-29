import { API_BASE, CLIENT_CODE, USE_MOCK } from "../config";

const USERS_KEY = "mvinn_users";
const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

// Every request goes to api.php?action=... as JSON and carries the database name.
const post = async (action, body = {}) => {
  const res = await fetch(`${API_BASE}/api.php?action=${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_code: CLIENT_CODE, ...body }),
  });
  return res.json();
};

// Check if the mobile number is already registered
export async function checkMobile(mobile) {
  if (USE_MOCK) {
    const user = getUsers().find((u) => u.mobile === mobile);
    return { exists: !!user, user: user || null };
  }
  return post("check_mobile", { mobile });
}

// Register a new customer
export async function registerUser(data) {
  if (USE_MOCK) {
    const user = { id: Date.now(), ...data };
    localStorage.setItem(USERS_KEY, JSON.stringify([...getUsers(), user]));
    return { success: true, user };
  }
  return post("register", data);
}

// Room types with the lowest price (used for "From Rs X / night")
export const getPublicRooms = () => post("get_public_rooms");

// Free rooms per room type for the chosen dates
export const checkAvailability = (check_in, check_out) =>
  fetch(`${API_BASE}/rooms.php?check_in=${check_in}&check_out=${check_out}`).then((r) => r.json());

// Contact form enquiry
export const sendEnquiry = (data) => content({ action: "enquiry", ...data });

// Website content, served by server/content.php (admin panel)
const content = (body) => fetch(`${API_BASE}/content.php`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((r) => r.json());
export const getContent = () => content({ action: "get" });
export const saveContent = (password, data) => content({ action: "save", password, data });