<<<<<<< HEAD
# PathFinder — AI-Powered Personalized Learning Path Recommender

PathFinder is an AI-powered learning platform that helps learners identify skill gaps, discover relevant learning resources, generate personalized learning roadmaps, track progress, and receive AI-based learning recommendations.

The project combines a React frontend with a FastAPI backend and integrates OpenAI for personalized learning assistance.

---

## 🚀 Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected API endpoints
- Secure user-specific data access

### 👤 Learner Profile
- Create and manage learner profiles
- Store learning goals and background information
- Retrieve personalized learner information

### 🧠 Skill Management
- Add learner skills
- Retrieve the current user's skills
- Analyze skill gaps based on learning goals

### 🎯 Skill Gap Analysis
- Compare current skills with target career/learning goals
- Identify missing skills
- Generate learning recommendations based on skill gaps

### 🗺️ Personalized Learning Roadmap
- Generate a customized learning roadmap
- Organize learning resources in a structured sequence
- Retrieve the learner's active roadmap

### 📊 Learning Progress
- Track resource completion
- Record progress percentage
- Track time spent learning
- Monitor overall learning progress

### 📝 Assessments
- Start assessments
- Submit assessment results
- Evaluate learner performance

### 🤖 AI Recommendations
- Personalized AI learning recommendations
- AI-powered learning advice
- Context-aware suggestions based on learner data

---

## 🏗️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- React Router
- CSS

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- JWT Authentication

### AI
- OpenAI API

### Development Tools
- Git
- GitHub
- VS Code
- Swagger / OpenAPI

---

## 📁 Project Structure

```text
PathFinder/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   └── services/
│   │
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── ...
│
├── docs/
│
├── .gitignore
└── README.md
=======
# PathFinder Frontend

A modern, production-quality frontend for the PathFinder AI-Powered Personalized Learning Path Recommender. 

Built with **React (Vite)**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack
- React 19 (Vite)
- TypeScript
- Tailwind CSS v4
- React Router v7
- React Query (TanStack Query) v5
- React Hook Form + Zod
- Axios
- Framer Motion
- Lucide React
- Sonner (Toasts)

## Folder Structure
- `src/api` - Axios instance and interceptors.
- `src/components/ui` - Reusable UI components (Button, Input, Card).
- `src/components/layout` - Layout components (Navbar, Sidebar).
- `src/context` - React Context (AuthContext).
- `src/hooks` - React Query custom hooks for API integration.
- `src/pages` - Main application pages (Landing, Login, Dashboard, etc.).
- `src/routes` - Application routing configurations.
- `src/types` - TypeScript interfaces mapped to backend schemas.
- `src/utils` - Utility functions (e.g., `cn` for Tailwind class merging).

## Running the Application

### 1. Set the API URL (Optional)
If your backend is not running on `http://localhost:8000`, create a `.env` file in the `frontend` directory and specify the URL:
```env
VITE_API_URL=http://your-backend-url
```

### 2. Install Dependencies
```bash
cd frontend
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
The application will be accessible at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```
This will compile the TypeScript code and generate static files in the `dist` folder.
>>>>>>> 70a4a2a (Update frontend and learning path features)
