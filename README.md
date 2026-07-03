# 🚦 Lane Logic - Smart Driving License & Traffic Management System

Lane Logic is a full-stack web application that simplifies the driving license process while integrating AI-based Traffic Sign Detection and Vehicle Counting.

---

## 📌 Features

### 👤 User
- Register and Login
- Apply for Learner's License (LLR)
- Schedule Driving Test
- View Application Status
- Change Password

### 👨‍💼 Staff
- Dashboard
- Manage Vehicles
- Evaluate Driving Tests
- Settings

### 👨‍💻 Admin
- Manage Users
- Manage Vehicles
- Manage LLR
- Manage Driving Licenses
- Dashboard

### 🤖 AI Modules
- Traffic Sign Detection (Flask + TensorFlow)
- Vehicle Counting (Django + OpenCV)

---

# 🛠 Technologies Used

### Frontend
- React.js
- HTML
- CSS
- Bootstrap
- Material UI

### Backend
- Node.js
- Express.js

### Database
- MySQL

### AI & Machine Learning
- Python
- TensorFlow
- OpenCV
- Flask

### Vehicle Counter
- Django
- OpenCV

---

# 📂 Project Structure

```
Lane-Logic
│
├── frontend
├── backend
├── Traffic_Sign(Backend)
├── vehiclecount(backend)
└── traffic_sign.sql
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/nikhilpoojary05/Lane-Logic.git
```

---

## Frontend

```bash
cd frontend
npm install
npm start
```

---

## Backend

```bash
cd backend
npm install
npm start
```

---

## Traffic Sign Detection

```bash
cd Traffic_Sign(Backend)
python -m venv .venv

# Activate environment
.\.venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

Runs on:

```
http://127.0.0.1:5000
```

---

## Vehicle Counter

```bash
cd vehiclecount(backend)

python -m venv .venv

.\.venv\Scripts\activate

pip install -r requirements.txt

python manage.py runserver
```

Runs on

```
http://127.0.0.1:8000
```

---

# Database

Import

```
traffic_sign.sql
```

into MySQL.

Update the database credentials in

```
backend/db.js
```

---

# Screenshots

## Home Page

(Add screenshot)

## Login

(Add screenshot)

## User Dashboard

(Add screenshot)

## Staff Dashboard

(Add screenshot)

## Admin Dashboard

(Add screenshot)

## Traffic Sign Detection

(Add screenshot)

## Vehicle Counting

(Add screenshot)

---

# Future Enhancements

- Live CCTV Integration
- Real-time Vehicle Detection
- Emergency Vehicle Clearance
- AI-based Traffic Prediction
- Smart Traffic Signal Control
- Cloud Deployment
- Mobile Application

---

# Authors

**Nikhil P**

Master of Computer Applications (MCA)

NMAM Institute of Technology

---

# License

This project is developed for educational and research purposes.
