# 🌌 Galaxy-Themed MERN Form Validation 

A visually immersive **MERN stack form validation system** featuring secure authentication, real-time validation, and a **Three.js-powered galaxy background** for a modern user experience.

---

## ✨ Features

- 🔐 Secure user registration & login
- 📧 Email + Username-based registration
- 🧠 Strong password validation (regex enforced)
- 🚫 Duplicate user prevention
- 🌌 Interactive galaxy background using **Three.js**
- ⭐ Realistic twinkling star effects
- 🪐 Saturn-ring styled galaxy animation
- 💬 Inline space-themed feedback messages (no alerts)
- 📱 Responsive & clean UI design

---

## 🛠 Tech Stack

**Frontend**
- HTML5
- CSS3 (Glassmorphism + Dark Galaxy Theme)
- JavaScript
- Three.js

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt.js

---

## 📂 Project Structure

```text
Form-Validation/
├── backend/
│   ├── controllers/
│   │   ├── loginController.js
│   │   ├── registerController.js
│   │   └── userController.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── config/
│   │   └── db.js
│   └── server.js
│
├── frontend/
│   ├── login.html
│   ├── signup.html
│   ├── style.css
│   ├── script.js
│   └── galaxy.js
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

2️⃣ Backend setup
cd backend
npm install


Create a .env file:

MONGO_URI=your_mongodb_connection_string


Run backend:

nodemon server.js

3️⃣ Frontend setup

Simply open:

frontend/login.html


in your browser
(or use Live Server in VS Code).
