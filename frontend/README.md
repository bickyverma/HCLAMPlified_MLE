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
