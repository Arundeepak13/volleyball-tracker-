# 🏐 Volleyball Attendance & Punishment Tracker

A full-stack web application to manage volleyball player attendance and automatically calculate punishments based on absent days.

## Tech Stack

| Layer     | Technology            |
|-----------|-----------------------|
| Frontend  | HTML, CSS, JavaScript |
| Backend   | Spring Boot 3 (Java 17) |
| Database  | MySQL                 |
| Build     | Maven                 |

---

## Features

- ✅ Add / remove players with positions
- 📋 Daily attendance marking (Present / Absent)
- 📊 Monthly report per player
- ⚡ Auto punishment calculation (1–31 levels)
- 🔄 Bulk attendance save per session

## Punishment Levels

| Absent Days | Punishment             |
|-------------|------------------------|
| 1           | Dive                   |
| 2           | Duck Walk              |
| 3           | Sit-Up (20x)           |
| 4           | Push-Up (20x)          |
| 5           | Squat (20x)            |
| 6           | Burpee (10x)           |
| 7           | 1 Round Ground         |
| ...         | ...escalating...       |
| 30          | ULTIMATE PUNISHMENT    |
| 31          | LEGENDARY PUNISHMENT   |

---

## Setup & Run

### 1. Database
```sql
CREATE DATABASE volleyball_db;
```

### 2. Backend
```bash
cd backend
cp src/main/resources/application.properties.template src/main/resources/application.properties
# Edit application.properties — set your MySQL password
mvn spring-boot:run
```
Backend runs at: `http://localhost:8080`

### 3. Frontend
Open `frontend/index.html` in your browser.
> Tip: Use VS Code Live Server extension for best experience.

---

## API Endpoints

| Method | Endpoint                              | Description             |
|--------|---------------------------------------|-------------------------|
| GET    | /api/players                          | Get all players         |
| POST   | /api/players                          | Add a player            |
| DELETE | /api/players/{id}                     | Remove a player         |
| GET    | /api/attendance/date/{date}           | Get attendance by date  |
| POST   | /api/attendance/bulk                  | Save bulk attendance    |
| GET    | /api/attendance/report?month=&year=   | Monthly report          |

---

## Project Structure

```
volleyball-tracker/
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── app.js
│       └── punishments.js
└── backend/
    ├── pom.xml
    └── src/main/java/com/volleyball/
        ├── VolleyballTrackerApplication.java
        ├── controller/
        │   ├── PlayerController.java
        │   └── AttendanceController.java
        ├── model/
        │   ├── Player.java
        │   └── Attendance.java
        ├── repository/
        │   ├── PlayerRepository.java
        │   └── AttendanceRepository.java
        └── service/
            └── AttendanceService.java
```

---

## GitHub Push (First Time)

```bash
git init
git add .
git commit -m "Initial commit: Volleyball Attendance Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/volleyball-tracker.git
git push -u origin main
```
