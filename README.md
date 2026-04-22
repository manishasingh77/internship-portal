# 🎯 Online Internship & Skill-Matching Portal

A full-stack web application with **Microservice Architecture** and **AI-powered Recommendation Engine** that matches students with internships based on their skills.

## 🏗️ Architecture
- **Frontend** — React.js + Tailwind CSS
- **User Service** — Node.js + Express + MongoDB (Authentication)
- **Internship Service** — Node.js + Express + MongoDB (Listings)
- **Recommendation Engine** — Python + Flask (Skill Matching Algorithm)

## ✨ Features
- Student & Employer authentication (JWT)
- Resume upload
- AI-powered skill-based internship matching
- Match score percentage for each internship
- Microservice architecture with independent services

## 🚀 How to Run

### Start all services:
```bash
# Terminal 1 - Frontend
cd frontend && npm start

# Terminal 2 - User Service
cd backend/user-service && node index.js

# Terminal 3 - Internship Service
cd backend/internship-service && node index.js

# Terminal 4 - Recommendation Engine
cd backend/recommendation-service && python3 app.py
```

## 🛠️ Tech Stack
- React.js, Tailwind CSS
- Node.js, Express.js
- Python, Flask
- MongoDB
- JWT Authentication
- Docker (coming soon)

## 👩‍💻 Author
Manisha Singh
