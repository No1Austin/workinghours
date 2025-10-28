
# Working-Hours Express App

A simple Express.js web application with:
- Three pages: **Home**, **Our Services**, **Contact Us**
- A shared navigation bar
- CSS styling
- A custom middleware that restricts access to **Monday–Friday, 09:00–17:00** in a configurable timezone.

## Quick Start

```bash
# 1) Extract and install
npm install

# 2) (Optional) Set the timezone; defaults to America/Toronto
# PowerShell (Windows):
setx TIMEZONE "America/Toronto"
# macOS/Linux (per-shell):
export TIMEZONE="America/Toronto"

# 3) Run
npm start
# Visit http://localhost:3000
```

## Files

- `server.js` — bootstraps the Express server, attaches middleware, and defines routes.
- `middleware/hours.js` — checks the current time using **luxon** and only allows access during working hours.
- `views/*.ejs` — EJS templates for the pages, all wrapped by `views/layout.ejs`.
- `public/styles.css` — site styling.

## Business Hours Logic

- Weekdays: Monday (1) through Friday (5)
- Hours: 09:00 inclusive to **before** 17:00 (i.e., last allowed minute is 16:59).
- Timezone: Uses `process.env.TIMEZONE` or defaults to `America/Toronto`.

## Notes

- The "Send" button on Contact Us is disabled (demo only).
- To change hours/days, edit `middleware/hours.js`.
- If you want a JSON response when closed (e.g., for APIs), you can detect `Accept: application/json` in the middleware and `res.json(...)` instead of rendering `closed.ejs`.
