📄 Automated Resume Screening System

An AI-powered Resume Screening System that helps recruiters quickly identify suitable candidates based on job requirements. This project combines **React (frontend)**, **Django REST Framework (backend)**, and **Firebase/ML logic** to automate resume parsing, skill extraction, and candidate-job matching.

🚀 Features

* Automated resume upload and parsing
* NLP-based skill extraction
* Candidate-job matching and scoring
* Recruiter dashboard with job role management
* Candidate portal to upload resume and view results
* Firebase authentication
* Real-time notifications and chat

🔥 Tech Stack

 Frontend

* React

 Backend

* Python
* Django
* Django REST Framework
* SQLite

📁 Project Structure

Automated-Resume-Screening-System/
│
├── client/
│   └── ResumeScreening/     # React frontend
│
└── server/
    └── ResumeScreening/     # Django backend

⚙️ Working Process

1. Recruiter adds job requirements.
2. Candidate uploads resume.
3. Backend extracts skills & experience.
4. System compares candidate profile with job role.
5. Recruiter sees matching score and shortlists candidate.

🧩 Installation

### 1. Clone the repository

bash
git clone https://github.com/anagha-r003/Automated-Resume-Screening-System.git


2. Backend Setup (Django)

bash
cd server/ResumeScreening
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver


3. Frontend Setup (React)

bash
cd client/ResumeScreening
npm install
npm run dev


🛠 Future Enhancements

* LLM-based resume evaluation
* Dashboard analytics for recruiters
* Vector embeddings for skill matching
* Multi-role job matching

👩‍💼 About

This project was developed as a BTech Final Year Project demonstrating AI + ML + Full Stack Development for real-world recruitment automation.

