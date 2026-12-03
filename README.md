# Event Management System

Individual full-stack capstone project built with React, Tailwind CSS, Node.js, Express and MongoDB.

## Features
- JWT login and registration with `SUPER_ADMIN`, `ORGANISER`, and `PARTICIPANT` roles
- Event creation, editing, publishing and deletion
- Participant booking, cancellation and booking history
- Duplicate-booking protection and atomic seat-capacity updates
- Role-protected dashboards and basic reports
- GitHub Actions CI workflow
- Azure App Service deployment workflow template

## Requirements
- Node.js 20+
- MongoDB Atlas connection string (or local MongoDB)

## Run locally

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Demo accounts
After running `npm run seed`:
- Super Admin: `admin@eventapp.com` / `Admin@123`
- Organiser: `organiser@eventapp.com` / `Organiser@123`
- Participant: `participant@eventapp.com` / `Participant@123`

Change these passwords before any public deployment. Seed script will create them only if they do not already exist.

## Important environment variables

Backend `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

Frontend `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## Azure deployment
Create an Azure App Service for the backend and a Static Web App (or App Service) for the frontend. Configure backend app settings `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and `NODE_ENV=production`. Set frontend `VITE_API_URL` to the deployed backend API URL and rebuild/redeploy.

The workflow in `.github/workflows/azure-deploy.yml` is a template: add the required GitHub secrets (`AZURE_WEBAPP_NAME`, `AZURE_WEBAPP_PUBLISH_PROFILE`) after creating your App Service. Do not commit secrets.

## GitHub
Create a repository in your own GitHub account, then:
```bash
git init
git add .
git commit -m "Initial Event Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Event-Management-System.git
git push -u origin main
```

## Notes
This is a working MVP starter. Test all flows with your own MongoDB database before assessment. Capacity updates use MongoDB conditional atomic updates to avoid overselling seats.
