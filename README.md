# ReLACC++ - Reinforcement Learning Adaptive C++ System

A desktop-based e-learning system for first-year CCS students at St. Peter's College.

## Setup Instructions

### 1. Install Dependencies
Open terminal in the project folder and run:
```
npm install
```

### 2. Set Up Supabase

1. Go to https://supabase.com and create a free project
2. Go to **SQL Editor** in your Supabase dashboard
3. Copy the contents of `seed.sql` and run it to create all tables and seed data
4. Go to **Project Settings > API** and copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key**

### 3. Configure the App

Open `js/supabase.js` and replace the placeholder values:
```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';
```

### 4. Run the Application
```
npm start
```

## Default Test Accounts

| Role | Username | Password |
|------|----------|----------|
| Admin | admin1 | admin123 |
| Teacher | teacher1 | teacher123 |
| Student | student1 | student123 |
| Student | student2 | student123 |

## Features

### Student
- Register/login with role selection
- Browse and select C++ topics to practice
- Answer adaptive multiple-choice exercises
- Pre-answer guide prompts (Flow Theory)
- View scores, attempts, mastery level, and class ranking
- Activity history

### Teacher
- Dashboard with class performance overview
- At-risk student detection
- Toggle topic availability and configure difficulty limits
- View and export class reports as CSV

### Admin
- Manage user accounts (add/edit/delete)
- Manage C++ question bank with topic and difficulty tagging
- Manage topics
- System monitoring dashboard

### Core Engine
- Content-based filtering matches questions by topic and difficulty
- RL-driven adaptive difficulty: increases after 3 correct, decreases after 2 wrong
- Performance tracking with scores, attempts, and time spent
- Automatic skill level updates

## Project Structure
```
Relacc/
  login.html, login.css       - Login UI (pre-designed)
  main.js, preload.js         - Electron main process
  package.json                - Dependencies
  seed.sql                    - Database seed data
  css/
    dashboard.css             - Shared dashboard styles
  js/
    supabase.js               - Supabase client config
    auth.js                   - Authentication helpers
    layout.js                 - Shared sidebar/header builder
    login.js                  - Login form handler
    signup.js                 - Signup form handler
    engine/
      filter.js               - Content-based question filtering
      rl.js                   - Reinforcement learning engine
      tracker.js              - Performance tracking
      checker.js              - Answer checking
  pages/
    signup.html               - Student registration
    student/                  - Student module pages
    teacher/                  - Teacher module pages
    admin/                    - Admin module pages
```

## Tech Stack
- **Desktop**: Electron
- **Frontend**: HTML, CSS, Vanilla JavaScript (ES Modules)
- **Database**: Supabase (PostgreSQL)
