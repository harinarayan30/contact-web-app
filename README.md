# MERN Contact Manager

A full-stack Contact Management Web Application built with the **MERN** stack (MongoDB, Express.js, React.js, Node.js).

## ✨ Features

- **JWT Authentication** – Secure login/register with bcrypt password hashing
- **Contact CRUD** – Create, read, update, delete contacts
- **Smart Search** – Regex-based search across name and email
- **Filter & Sort** – Filter by tags, favorites; sort by name/date
- **Dark Mode** – Toggle with localStorage persistence
- **CSV Export** – Download contacts as CSV file
- **Favorite Contacts** – Star/unstar contacts
- **Responsive Design** – Mobile-first with Tailwind CSS
- **Toast Notifications** – Feedback for all actions

## 📁 Project Structure

```
├── server/                     # Backend API
│   ├── config/db.js            # MongoDB connection
│   ├── controllers/            # Auth & Contact controllers
│   ├── middleware/              # Auth & error handling
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API routes
│   └── server.js               # Entry point
│
├── client/                     # Frontend React App
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── context/            # AuthContext (Context API)
│   │   ├── pages/              # Login, Register, Dashboard
│   │   ├── services/           # Axios API layer
│   │   ├── utils/              # Helpers (CSV, debounce)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository
```bash
git clone <repo-url>
cd <project-folder>
```

### 2. Backend Setup
```bash
cd server
cp .env.example .env
# Edit .env with your values:
#   MONGO_URI=mongodb+srv://...
#   JWT_SECRET=your_secret_key
#   CLIENT_URL=http://localhost:5173
npm install
npm run dev
```

### 3. Frontend Setup
```bash
cd client
cp .env.example .env
# Edit .env:
#   VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

### 4. Open in browser
Visit `http://localhost:5173`

## 🔌 API Endpoints

| Method | Endpoint             | Auth | Description          |
|--------|----------------------|------|----------------------|
| POST   | /api/auth/register   | No   | Register new user    |
| POST   | /api/auth/login      | No   | Login user           |
| GET    | /api/auth/me         | Yes  | Get current user     |
| GET    | /api/contacts        | Yes  | Get all contacts     |
| POST   | /api/contacts        | Yes  | Create contact       |
| PUT    | /api/contacts/:id    | Yes  | Update contact       |
| DELETE | /api/contacts/:id    | Yes  | Delete contact       |

### Query Parameters (GET /api/contacts)
- `search` – Search in name/email (regex, case-insensitive)
- `tag` – Filter by tag name
- `favorite` – Filter favorites (`true`/`false`)
- `sort` – Sort order: `name`, `oldest` (default: newest)

## 🌐 Deployment

### Backend (Render / Railway)
1. Create a new Web Service
2. Set build command: `npm install`
3. Set start command: `node server.js`
4. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` (your frontend URL)

### Frontend (Vercel / Netlify)
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable:
   - `VITE_API_URL=https://your-backend-url/api`

## 🔒 Environment Variables

### Server (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/contact-manager
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🧪 Test Cases

- ✅ Auth protected routes – unauthenticated access redirects to login
- ✅ Invalid login – returns "Invalid credentials"
- ✅ API error responses – consistent `{ message }` format
- ✅ Empty contact list – shows empty state UI
- ✅ Invalid token – auto-logout via axios interceptor
- ✅ Search/filter – regex search + tag/favorite filtering
- ✅ CSV export – generates downloadable file
