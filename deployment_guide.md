# Sip & Serve Café – Production Deployment Guide
## Phase 8: Environments Setup & Cloud Deployments

This guide covers setting up the system locally and deploying the frontend to GitHub Pages and the backend to Render, with MongoDB Atlas.

---

## 💻 1. Local Environment Setup

### Node.js & npm Installation
1. Download and run the official installer for your operating system:
   * [Node.js Official Downloads](https://nodejs.org/en/download/) (LTS v18+ recommended).
2. Verify the installation in your terminal:
   ```bash
   node -v
   npm -v
   ```

### MongoDB Community Server Setup
1. Download the community server installer:
   * [MongoDB Community Downloads](https://www.mongodb.com/try/download/community).
2. Complete the installation steps and start the MongoDB service:
   * **Windows**: Run Command Prompt as Administrator and execute:
     ```cmd
     net start MongoDB
     ```
   * **macOS / Linux**: Start the service via homebrew or systemd:
     ```bash
     brew services start mongodb-community
     ```

### Local Project Launch
1. Open the project folder and navigate to the backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sip-serve
   JWT_SECRET=super_secret_sip_serve_token_key_123!
   ```
4. Start the server:
   ```bash
   npm start
   ```

---

## ☁️ 2. MongoDB Atlas Configuration (Cloud Database)

1. Sign up for a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new shared cluster (e.g., M0 Free tier).
3. Set up database security access:
   * Go to **Database Access** and create a user (e.g., `db_user`) with a strong password. Note the credentials.
   * Go to **Network Access** and click **Add IP Address**. Choose **Allow Access from Anywhere (0.0.0.0/0)** to allow connection from Render.
4. Copy the connection URI:
   * Click **Connect** on your Database cluster, select **Drivers**, and copy the connection string. It should look like this:
     `mongodb+srv://db_user:<password>@cluster0.abcde.mongodb.net/sip-serve?retryWrites=true&w=majority`
5. Replace `<password>` with your database user's password. Keep this URI ready for Render environment setup.

---

## 🌐 3. Backend Deployment on Render

1. Sign up for an account at [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository containing the backend code.
4. Set the build parameters:
   * **Name**: `sip-serve-backend`
   * **Environment**: `Node`
   * **Root Directory**: `backend`
   * **Build Command**: `npm install`
   * **Start Command**: `node server.js`
   * **Instance Type**: Select **Free**.
5. Add the environment variables:
   * Go to the **Environment** tab and add:
     * `MONGODB_URI`: *Your MongoDB Atlas connection URI.*
     * `JWT_SECRET`: *A strong, secure token secret.*
     * `NODE_ENV`: `production`
6. Click **Deploy Web Service**.
7. Once deployed, copy your Web Service URL (e.g., `https://sip-serve-backend.onrender.com`).

---

## 🖨️ 4. Frontend Deployment on GitHub Pages

### Link the Frontend to the Production Backend
Before deploying the frontend, update `frontend/js/main.js` to point to your deployed Render backend instead of localhost.

1. Open [main.js](file:///c:/Users/Jyothiswar%20Reddy/OneDrive/Desktop/se/frontend/js/main.js).
2. Update the API URL constant:
   ```javascript
   const API_URL = 'https://sip-serve-backend.onrender.com/api';
   ```

### Deploy to GitHub Pages
1. Push your code to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Configure production API URL"
   git remote add origin https://github.com/your-username/sip-serve.git
   git branch -M main
   git push -u origin main
   ```
2. On GitHub, go to your repository's **Settings** tab.
3. In the left sidebar, click **Pages** (under the "Code and automation" section).
4. Under **Build and deployment**:
   * Set **Source** to `Deploy from a branch`.
   * Under **Branch**, select `main` and set the folder to `/frontend`.
   * Click **Save**.
5. GitHub will deploy the site. Your frontend will be live at:
   `https://your-username.github.io/sip-serve/`

---

## 📋 5. Pre-Deployment Checklist
- [ ] MONGODB_URI in Render points to MongoDB Atlas (not localhost).
- [ ] Network access rules on MongoDB Atlas allow access from `0.0.0.0/0`.
- [ ] JWT_SECRET is configured with a secure key.
- [ ] The `API_URL` constant in `frontend/js/main.js` matches your Render URL.
- [ ] Test cases pass on the production environment.

---

## 🔍 6. Troubleshooting Guide

### 1. "Not Authorized" Errors on Admin Actions
* **Cause**: Missing or invalid JWT tokens in the request header.
* **Solution**: Check that the `token` exists in `localStorage`. Log out and log back in to generate a new token.

### 2. Render Deployment Fails
* **Cause**: Missing dependencies or incorrect root directory configurations.
* **Solution**: Verify that `backend/package.json` lists all required dependencies. Ensure the Render Root Directory parameter is set to `backend`.

### 3. API Requests Fail (Failed to Fetch)
* **Cause**: The Render backend is in "cold start" sleep mode (common on Free tiers).
* **Solution**: It can take 30-50 seconds for the Render free instance to spin up after inactivity. Wait a minute and reload the frontend page.
