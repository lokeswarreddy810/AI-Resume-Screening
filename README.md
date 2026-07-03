# 🤖 AI Resume Screening & Interview Assistant

An AI-powered recruitment platform that automates resume screening, candidate management, and semantic candidate search using NLP embeddings.

Built with **FastAPI**, **React**, **MySQL**, **Sentence Transformers**, and **Docker**.

---

# 📌 Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Role-Based Authorization (Admin / HR)
- Protected APIs

---

## Candidate Management

- Upload Resume (PDF/DOCX)
- Resume Parsing
- Extract:
  - Name
  - Email
  - Phone
  - Skills
  - Education
  - Experience
- Update Candidate
- Delete Candidate
- View Candidate Details
- Search Candidate

---

## AI Resume Screening

- Resume Embedding Generation
- Sentence Transformers
- Semantic Search
- Cosine Similarity Matching
- AI Candidate Ranking

---

## Job Management

- Create Job
- Update Job
- Delete Job
- View Jobs
- AI Candidate Matching

---

## Analytics Dashboard

- Total Candidates
- Active Jobs
- AI Evaluations
- Average Match Score
- Skills Distribution
- Match Score Charts

---

## Resume Processing

Supports:

- PDF
- DOCX

Automatically extracts:

- Candidate Name
- Email
- Phone Number
- Skills
- Education
- Experience

---

## AI Features

- Resume Embeddings
- Semantic Candidate Search
- Candidate Ranking
- Similarity Percentage

---

## Security

- JWT Authentication
- Password Hashing
- Role-Based Access
- Request Logging
- Global Exception Handling
- Rate Limiting
- Request ID Middleware

---

## Docker Support

- Dockerfile (Backend)
- Dockerfile (Frontend)
- Docker Compose
- MySQL Container

---

# 🛠 Tech Stack

## Backend

- FastAPI
- SQLAlchemy
- Alembic
- MySQL
- PyMuPDF
- python-docx
- Sentence Transformers
- NumPy
- JWT Authentication

---

## Frontend

- React
- TypeScript
- Material UI
- Axios
- React Router
- Recharts

---

## Database

- MySQL

---

## AI

- Sentence Transformers
- all-MiniLM-L6-v2
- Cosine Similarity
- Resume Embeddings

---

# 📂 Project Structure

```
Task6
│
├── backend
│   ├── app
│   │   ├── ai
│   │   ├── core
│   │   ├── database
│   │   ├── middleware
│   │   ├── models
│   │   ├── modules
│   │   ├── security
│   │   ├── uploads
│   │   ├── utils
│   │   └── main.py
│   │
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   ├── Dockerfile
│   └── vite.config.ts
│
├── docker-compose.yml
└── README.md
```

---

# ⚙ Environment Variables

Create a `.env` file inside **backend**.

```env
APP_NAME=AI Resume Screening API

DEBUG=True

HOST=0.0.0.0

PORT=8000

DATABASE_URL=mysql+pymysql://root:1234@localhost:3306/ai_resume_db

SECRET_KEY=your_secret_key

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=60
```

---

# 💻 Installation

## Clone Repository

```bash
git clone <repository-url>

cd Task6
```

---

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

---

## Database Migration

```bash
alembic upgrade head
```

---

## Run Backend

```bash
uvicorn app.main:app --reload
```

Backend:

```
http://127.0.0.1:8000
```

Swagger:

```
http://127.0.0.1:8000/docs
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```
http://localhost:5174
```

---

# 🐳 Docker

## Build

```bash
docker compose build
```

## Run

```bash
docker compose up
```

Or

```bash
docker compose up --build
```

---

# 📊 API Modules

## Authentication

```
POST /auth/register

POST /auth/login

GET /auth/profile
```

---

## Candidates

```
POST /candidates/upload

GET /candidates

GET /candidates/{id}

PUT /candidates/{id}

DELETE /candidates/{id}

GET /candidates/search
```

---

## AI

```
POST /ai/match

POST /candidates/semantic-search
```

---

## Jobs

```
POST /jobs

GET /jobs

PUT /jobs/{id}

DELETE /jobs/{id}
```

---

## Analytics

```
GET /analytics/dashboard

GET /analytics/charts
```

---

# 🧠 AI Workflow

```
Resume Upload

↓

Resume Parsing

↓

Extract Candidate Information

↓

Generate Sentence Embedding

↓

Store Embedding

↓

Semantic Search

↓

Cosine Similarity

↓

Rank Candidates

↓

Display Best Matches
```

---

# 📸 Application Screens

- Login
- Dashboard
- Candidate Management
- Resume Upload
- AI Semantic Search
- Job Management
- Analytics Dashboard

---

# Future Enhancements

- Email Invitations
- Interview Scheduling
- AI Interview Question Generator
- Streaming AI Responses
- Cloud Deployment
- GitHub Actions CI/CD
- Multi-language Resume Parsing

---

# 👨‍💻 Author

**Lokeswar Reddy**

---

# 📄 License

This project is developed for educational and learning purposes.