# Fahimul Arefin MERN Portfolio with Chatbot

A complete portfolio website built with:

- React + Vite frontend
- Node.js + Express backend
- MongoDB + Mongoose contact-message storage
- Built-in rule-based chatbot that answers questions about Fahimul's skills, projects, education, certificates, and contact details

## Project Structure

```text
fahimul-portfolio-mern/
├── client/          # React frontend
├── server/          # Express + MongoDB backend
├── package.json     # Root scripts
└── README.md
```

## 1. Install Requirements

Install Node.js and MongoDB first. Then run:

```bash
npm run install-all
```

## 2. Configure Environment Variables

Create `server/.env` from `server/.env.example`:

```bash
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/fahimul_portfolio
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Create `client/.env` from `client/.env.example`:

```bash
VITE_API_URL=http://localhost:5000/api
```

## 3. Run Development Server

From the root folder:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000/api/health

## 4. Main API Endpoints

```http
GET  /api/portfolio
POST /api/contact
POST /api/chatbot
GET  /api/health
```

Example chatbot request:

```json
POST /api/chatbot
{
  "message": "What projects has Fahimul built?"
}
```

## 5. Production Build

```bash
npm run build
npm start
```

After build, the Express server serves the React app from `client/dist`.

## 6. Deployment Notes

For Render or similar hosting:

- Build command: `npm run install-all && npm run build`
- Start command: `npm start`
- Add environment variables:
  - `MONGODB_URI`
  - `CLIENT_URL`
  - `NODE_ENV=production`

## 7. Customization

Update portfolio content in:

```text
server/src/data/profileData.js
```

Update frontend design in:

```text
client/src/styles.css
client/src/App.jsx
```

