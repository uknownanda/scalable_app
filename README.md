📓 Scalable Notes App

A modern, beautifully designed MERN-based note-taking application with authentication, tagging, pinning, search, and a premium dark UI.

Built with React + Express + MongoDB, styled using Tailwind CSS, and deployed on Vercel / Render.

🚀 Live Demo

Frontend: Add your Vercel URL here
Backend: Add your Render API URL here

✨ Features
📝 Notes

Create, edit, and delete notes

Add multiple tags (comma separated)

Pin / unpin notes

Beautiful dark-themed Note Cards

Responsive grid layout

Real-time search

Filter by pinned / unpinned / all

🔐 Authentication

JWT-based login & register

Protected dashboard & profile pages

User profile with editable name

🎨 UI / UX

Fully modern dark theme

Neon-gradient highlights

Glassmorphism cards

Smooth transitions & shadows

Mobile-friendly responsive layout

⚙️ Tech Stack

Frontend: React, React Router, Axios, Tailwind CSS
Backend: Node.js, Express.js, MongoDB, Mongoose
Auth: JWT (JSON Web Token)
Deployment: Vercel (frontend) + Render (backend)
Database: MongoDB Atlas

📁 Project Structure
root/
 ├── client/        # React frontend (Vercel deployed)
 ├── server/        # Node.js backend (Render deployed)
 ├── README.md
 └── package.json

🛠 Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/YOUR_USERNAME/REPO_NAME.git
cd REPO_NAME

🖥️ Frontend Setup
cd client
npm install
npm run dev


Environment variables (create .env):

VITE_API_URL=https://your-backend-url.onrender.com

🔧 Backend Setup
cd server
npm install
npm start


Environment variables (.env):

MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
PORT=5000

🚀 Deployment
Frontend (Vercel)

Connect GitHub repo

Select frontend folder

Build command: npm run build

Output: dist

Add environment variables

Deploy

Backend (Render)

New Web Service

Select repo

Build command: npm install

Start command: npm start

Add environment variables

Deploy

🔌 API Endpoints (Backend)
Auth
Method	Endpoint	Description
POST	/auth/register	Create an account
POST	/auth/login	Log in & receive JWT
User
Method	Endpoint	Description
GET	/users/me	Get current user
PUT	/users/me	Update name
Notes
Method	Endpoint	Description
GET	/notes	Get notes (with search & filter)
POST	/notes	Create note
PUT	/notes/:id	Update note (toggle pin)
DELETE	/notes/:id	Delete note
📸 Screenshots (Optional)

Add images of your dashboard, notes, login page, etc.
Example:

/screenshots/dashboard.png
/screenshots/auth.png
/screenshots/notes.png

🤝 Contributions

Pull requests are welcome. For major changes, open an issue first to discuss your ideas.

📜 License

MIT License © 2025
