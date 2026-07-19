# Creative Confection by Deepa

A modern e-commerce and portfolio website for Creative Confection by Deepa, featuring an admin dashboard, custom email replies, and a sleek dark mode.

## Local Setup

1. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file inside the `server/` folder and add your Gmail credentials:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_APP_PASSWORD=your-app-password
   ```

4. **Run Locally:**
   - Frontend: `npm run dev` in the root folder.
   - Backend: `npm start` in the `server` folder.

---

## Deployment Guide

This project is separated into a frontend (React + Vite) and a backend (Node.js + Express). The recommended way to deploy this is hosting the backend on **Render** and the frontend on **Vercel**.

### 1. Deploying the Backend on Render
1. Go to [Render](https://render.com/) and create a new **Web Service**.
2. Connect your GitHub account and select this repository.
3. Configure the Web Service:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Under **Environment Variables**, add:
   - `EMAIL_USER`: your Gmail address
   - `EMAIL_APP_PASSWORD`: your generated Gmail App Password
5. Click **Create Web Service**. 
6. Once deployed, copy your Render URL (e.g., `https://craft-backend.onrender.com`).

### 2. Updating the Frontend API URLs
Before deploying the frontend, you need to point it to your live backend.
1. Open the project in VS Code.
2. Search for `http://localhost:5000` across all files (mostly in `src/pages/AdminDashboard.jsx`, `src/pages/CustomOrder.jsx`, and `src/context/CartContext.jsx`).
3. Replace `http://localhost:5000` with your new Render URL (e.g., `https://craft-backend.onrender.com`).
4. Commit and push these changes to GitHub:
   ```bash
   git add .
   git commit -m "Update API endpoints for production"
   git push origin main
   ```

### 3. Deploying the Frontend on Vercel
1. Go to [Vercel](https://vercel.com/) and click **Add New > Project**.
2. Import this repository from GitHub.
3. Vercel will automatically detect that it is a Vite (React) project.
4. Leave the Framework Preset as `Vite`.
5. Click **Deploy**.
6. Once finished, Vercel will give you a live URL for your website!

### Final Verification
- Visit your Vercel URL.
- Test the contact form and cart checkout to ensure emails and orders are sent successfully to your Render backend.
- Test the Admin Dashboard using the default credentials (`admin` / `admin`).
