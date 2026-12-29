# M Vinn Hotel frontend (React + Vite)
Run: npm install, npm run dev. Live: set API_BASE in src/config.js, npm run build, upload dist/ (keep .htaccess).

| To change | File |
|---|---|
| Home, About, Gallery, Contact | src/pages/<name>.jsx |
| Services, Restaurant, Hotel | src/pages/ (Cards.jsx is the shared list) |
| Login / register | src/pages/Login.jsx |
| Header, footer, map | src/layout/ |
| Admin panel (/admin) | src/admin/Admin.jsx |
| Server calls | src/api/index.js |
| Default text, prices | src/data/ |
| Styles | src/styles.css (main), src/extra.css (additions) |

Admin setup: upload server/content.php next to api.php and fill its values.
Then in /admin set links.selfOrder and links.selfBooking to your self-order and self-booking page addresses.
