# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Crystal People Lite 💎

## Demo Login Credentials

Use the following credentials to access the application:

| Role | Email | Password |
|---|---|---|
| Manager | `manager@crystal.com` | `manager123` |
| Employee | `employee@crystal.com` | `employee123` |

### How to Log In

1. Open the Crystal People Lite application.
2. Enter the email address and password.
3. Click **Sign In**.
4. The Manager account opens the Manager Dashboard.
5. The Employee account opens the Employee Dashboard.

**Important:** The employee email must match an employee record in the Supabase `employees` table to display the correct employee information.

**Demo Note:** These are demonstration credentials for the assignment. The current login uses hardcoded frontend checks and is not production-level authentication. A secure authentication system should be implemented before real-world use.



An AI-powered Employee Performance Management System that helps managers evaluate employee performance, identify strengths and weaknesses, and generate actionable improvement suggestions.

## 🚀 Features

- **Manager Dashboard:** View and manage employee performance.
- **Employee Dashboard:** View individual performance and feedback.
- **Performance Tracking:** Evaluate employees based on quality, attendance, teamwork, and other parameters.
- **AI-Powered Analysis:** Uses Google Gemini AI to analyse monthly employee performance.
- **Strength Identification:** Highlights employee strengths and achievements.
- **Improvement Suggestions:** Generates practical recommendations for future performance.
- **Supabase Integration:** Stores and manages application data.

## 🛠️ Technologies Used

**Frontend:**
- React.js
- JavaScript
- CSS
- Vite

**Backend:**
- Node.js
- Express.js

**Database and Services:**
- Supabase

**AI Integration:**
- Google Gemini API

## 📂 Project Structure

```text
crystal-people-lite/
├── public/
├── server/
│   ├── server.js
│   └── package.json
├── src/
│   ├── assets/
│   ├── lib/
│   ├── pages/
│   │   ├── EmployeeDashboard.jsx
│   │   └── ManagerDashboard.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Rimjhim6/crystal-people-lite.git
cd crystal-people-lite
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the server folder and add your credentials:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Add any other environment variables required by your application.

Configure the frontend Supabase credentials according to your existing application setup.

**Important:** Never upload your `.env` file or expose your API keys publicly.

### 5. Start the backend

From the server directory:

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🤖 AI-Powered Performance Analysis

Crystal People Lite integrates Google Gemini AI to analyse employee performance data.

The AI feature helps managers:

- Identify employee strengths.
- Highlight areas requiring improvement.
- Analyse monthly performance.
- Generate actionable recommendations.
- Support better performance management decisions.

## 🔐 Security

- API keys are stored in environment variables.
- Environment files are excluded using `.gitignore`.
- Supabase is used for database and application services.

## 👩‍💻 Developer

**Rimjhim Kumari**

B.Tech Graduate | Information Technology

GitHub: https://github.com/Rimjhim6
<img width="743" height="502" alt="Screenshot 2026-12-09 170950" src="https://github.com/user-attachments/assets/17c4d203-b04c-4a94-8643-e44ea2e7a8e6" />
<img width="212" height="331" alt="image" src="https://github.com/user-attachments/assets/1458d963-c2ec-4577-8a92-02932c665d97" />
<img width="928" height="488" alt="image" src="https://github.com/user-attachments/assets/116fade0-980e-402f-9aa8-b72d89b47dab" />
<img width="634" height="495" alt="image" src="https://github.com/user-attachments/assets/bc9df358-2756-442d-b33c-6001c0b7c415" />


<img width="589" height="305" alt="Screenshot 2026-12-09 134012" src="https://github.com/user-attachments/assets/e570d21b-0f69-4fe7-9f6b-7a5fab845745" />

---

⭐ If you find this project interesting, consider giving it a star!
