# CR.Arcent Technology

CRAT's website is built with React and Vite. Its Express API stores shop
products and website submissions in MongoDB, sends email notifications, and
provides an authenticated admin dashboard.

## Run locally

1. Install Node.js 20 or newer.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env` and configure:
   - `MONGODB_URI`: defaults to the local MongoDB database at
     `mongodb://127.0.0.1:27017/crat`. Install and start MongoDB Community
     Server locally before starting the API.
   - `ADMIN_PASSWORD`: a strong password for the admin dashboard.
   - `JWT_SECRET`: a random secret of at least 32 characters.
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_FROM`:
     authenticated SMTP details. For Gmail, use a Google app password.
   - `ADMIN_EMAIL`: notification recipient (defaults to
     `jsongclaude21@gmail.com`).
   - `CLIENT_ORIGIN`: local site origin; for deployment, set the deployed
     frontend origin.
   - `TRUST_PROXY=true` only when the API host sits behind one trusted reverse
     proxy; otherwise leave it false.

4. Start both the Express API and Vite:

   ```sh
   npm run dev
   ```

   The frontend runs at `http://localhost:5173`; the API listens on port 4000.
   The Vite development server proxies `/api` requests to Express. The first
   API start seeds an empty product collection with the current catalog.
   The API requires a reachable MongoDB instance and the server settings above;
   if it cannot connect, check the API startup error in the terminal. To run
   only the frontend, use `npm run dev:web`.

## Deployment

Deploy the Vite frontend and Express API to hosting that supports Node.js.
Configure all server environment variables from `.env.example` on the API
host. Set `CLIENT_ORIGIN` to the frontend's exact public origin. If frontend
and API use separate domains, set `VITE_API_URL` at frontend build time to the
API base URL (without a trailing slash). Never put MongoDB, SMTP, admin, or JWT
secrets in frontend variables.

The API persists orders, training/internship applications, project requests,
contact messages, and product catalog edits in MongoDB. It emails
`ADMIN_EMAIL` for each submission and sends a confirmation to applicants who
provide an email address. If SMTP is unavailable, the submission is still
stored and the client is told that the admin email alert failed; the API logs
the SMTP error.

The **Admin** link in the footer authenticates against `ADMIN_PASSWORD`.
Submissions and product management in the dashboard require a valid server
token. On the first successful admin login, old submissions in that browser's
local storage are imported into MongoDB and removed from local storage after
successful migration.
