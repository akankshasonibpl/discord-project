# Discord project – Full Stack Application

A Full Stack Discord-inspired application designed to provide real-time communication, user authentication, and community-based interaction.

The project is currently under development, starting with a scalable backend architecture using Node.js, Express.js, and MongoDB.

## 🚀 Project Overview

Discord Clone is a full-stack web application inspired by Discord. The goal is to build a platform where users can create communities, communicate with other users, and interact through channels.

The backend follows a layered architecture to maintain clean, modular, and maintainable code.

## 🛠️ Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication & Security**
- JSON Web Token (JWT)
- Access Token & Refresh Token
- HTTP-only Cookies
- Bcrypt.js
- Zod Validation
- Helmet
- Cookie Parser

**File Upload & Storage**
- ImageKit
- Multer

**Development Tools**
- Git & GitHub
- Postman
- VS Code

## ✨ Implemented Features

- User Registration and Login
- JWT-based Authentication
- Access Token and Refresh Token Management
- Secure HTTP-only Cookie Handling
- Password Hashing using Bcrypt
- Authentication Middleware
- Request Validation using Zod
- Centralized Error Handling Middleware
- Layered Backend Architecture (DAO, Service, Controller)
- Avatar Image Upload using ImageKit and Multer

## 🏗️ Backend Architecture

The backend follows a layered architecture to separate responsibilities and improve code maintainability.

- **Routes:** Defines API endpoints.
- **Controllers:** Handles incoming requests and responses.
- **Services:** Contains application business logic.
- **DAO:** Handles database operations.
- **Models:** Defines MongoDB schemas.
- **Middleware:** Handles authentication, validation, and errors.
- **Config:** Manages database and external service configurations.

## 📁 Project Structure

```text
discord-project/
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dao/
│   │   ├── middleware/
│   │   ├── model/
│   │   ├── routes/
│   │   ├── service/
│   │   └── utils/
│   │
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/akankshasonibpl/discord-project.git
```

**2. Navigate to the backend folder**

```bash
cd discord-project/server
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the server directory and configure the required MongoDB, JWT, and ImageKit credentials according to the project configuration.

**5. Start the development server**

```bash
npm run dev
```

## 🔮 Upcoming Features

- React.js Frontend
- User Profile Management
- Real-time Messaging using Socket.io
- Server and Channel Management
- One-to-One and Group Chats
- Online/Offline User Status
- Real-time Notifications

## 🎯 Project Goals

- Build a complete Full Stack application.
- Implement secure authentication and authorization.
- Understand scalable backend architecture.
- Integrate real-time communication.
- Develop practical experience with modern web technologies.

## 👩‍💻 Developer

**Akanksha Soni**

Full Stack Developer | React.js | Node.js | Express.js | MongoDB

- GitHub: https://github.com/akankshasonibpl

---

*This project is actively under development. More features and improvements will be added as development progresses.*
