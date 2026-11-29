# HIVE 2K27 Hackathon Backend API

Robust Node.js + Express backend powering registrations for **HIVE 2K27** (Health Innovation Veterinary Engineering), connecting MongoDB, Google Form relay, and automated email notifications to `hivethehackathon@gmail.com`.

---

## 🚀 Key Features

1. **MongoDB Database Persistence**:
   - Stores full team registration documents using Mongoose (`Registration` schema).
   - Tracks unique Ticket IDs (`HIVE-2K27-XXXXXX`), team lead contact, institutional details, and member rosters.
   - Auto-indexing on `ticketId`, `teamName`, and `teamLeadEmail`.

2. **Google Form & Sheets Relay**:
   - Dispatches submissions directly to the official Google Form endpoint (`https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/formResponse`).
   - Maps payload to exact Google Form entry IDs.
   - Records Google Form response code (`googleFormSync.statusCode`) in MongoDB.

3. **Email Notification Pipeline**:
   - **Admin Notification**: Instantly delivers full registration briefs to `hivethehackathon@gmail.com`.
   - **Participant Pass**: Delivers official CyberPass confirmation to the team lead's email.
   - Built-in simulation fallback if SMTP credentials are not yet set in `.env` (logs full preview to console, never halts server).

4. **Dual Google Form Webhook**:
   - Provides `POST /api/webhook/google-form` and Google Apps Script (`google-apps-script.js`).
   - If someone fills out the Google Form directly, it automatically writes to MongoDB and notifies `hivethehackathon@gmail.com`.

---

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/register` | Primary registration endpoint from website (Saves to MongoDB, relays to Google Form, emails organizers) |
| `POST` | `/api/webhook/google-form` | Catches direct submissions from Google Form Apps Script |
| `GET` | `/api/registrations` | List all registered teams (supports search via `?q=...`) |
| `GET` | `/api/registrations/:ticketId` | Lookup a specific registration by Ticket ID |
| `GET` | `/api/health` | Health check (checks MongoDB state, SMTP configuration) |
| `GET` | `/` | API status index |

---

## 📦 Quick Start

### 1. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/hive_hackathon
ADMIN_EMAIL=hivethehackathon@gmail.com

# For real Gmail delivery:
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=hivethehackathon@gmail.com
SMTP_PASS=your-16-character-app-password
```

### 2. Start the Backend Server
```bash
# In Hive directory:
npm run server

# Or with auto-reload (watch mode):
npm run server:dev
```

The server will start on `http://localhost:5000`.

### 3. Start the Frontend
In another terminal window:
```bash
npm run dev
```
Vite automatically proxies `/api` calls to `http://localhost:5000`.

---

## 🔐 How to get a Gmail App Password
To enable live email delivery from `hivethehackathon@gmail.com`:
1. Log into `hivethehackathon@gmail.com` in Google.
2. Go to **Google Account** > **Security**.
3. Enable **2-Step Verification** (if not already enabled).
4. Search for or navigate to **App Passwords** (`https://myaccount.google.com/apppasswords`).
5. Create a new app name (e.g. `HIVE Backend Server`).
6. Copy the generated 16-character password and paste it into `server/.env` under `SMTP_PASS`.

---

## 📋 Connecting Google Form Directly (Optional)
If you also want direct Google Form submissions to sync with MongoDB:
1. Open your Google Form / linked Google Sheet.
2. Go to **Extensions** > **Apps Script**.
3. Copy the contents of `server/google-apps-script.js` and paste them into the script editor.
4. Set `BACKEND_WEBHOOK_URL` to your server's public URL.
5. Add an **On form submit** trigger.
