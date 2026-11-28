# 🎵 Spotify — Full-Stack Music Streaming Application

<div align="center">

![Spotify Banner](https://coresg-normal.trae.ai/api/v1/text_to_image?prompt=A%20professional%20banner%20for%20a%20Spotify%20inspired%20full%20stack%20music%20streaming%20application%20with%20music%20notes%2C%20sound%20waves%2C%20modern%20tech%20elements%20in%20dark%20theme%20and%20Spotify%20green%20accent&image_size=landscape_16_9)

</div>

<div align="center">

[![Node.js](https://img.shields.io/badge/Node.js-v20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-v5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](LICENSE)

</div>

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [Installation and Setup](#-installation-and-setup)
- [API Documentation](#-api-documentation)
- [API Flow](#-api-flow)
- [Security](#-security)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

## 🔭 Overview

A Spotify-inspired full-stack music streaming application built using React, Node.js, Express.js, and MongoDB.

The application combines a React-based frontend with a RESTful backend API to provide music discovery, user authentication, music management, album organization, and artist-specific functionality.

The project demonstrates full-stack development practices, including modular backend architecture, database modeling, authentication and authorization, cloud media storage, API integration, and frontend-backend communication.

## ✨ Features

### 🔐 Authentication and Authorization

- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Cookie-based authentication
- Protected routes
- Role-based access control for users and artists
- Logout functionality

### 🎤 Artist Features

- Artist-specific dashboard
- Upload music tracks
- Manage music metadata
- Create and manage albums
- Cloud-based media storage

### 🎵 Music Management

- Browse music tracks
- Retrieve music from the backend
- Music playback interface
- Album listing
- Album details and associated tracks
- Artist-based music management

### 🖥️ Frontend

- React-based user interface
- Login and registration pages
- Home page for music discovery
- Album browsing and album details
- Artist dashboard
- Reusable music cards
- Music player interface
- Context-based state management for authentication and music

### ⚙️ Backend

- RESTful API architecture
- MVC architecture with a service layer
- MongoDB database integration
- Mongoose models
- Authentication middleware
- Role-based authorization
- Cloud media storage integration
- File upload handling

## 🏗️ Architecture

### Full-Stack Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[REST API]
    B --> C[Express Routes]
    C --> D[Middleware]
    D --> E[Controllers]
    E --> F[Service Layer]
    F --> G[MongoDB]
    F --> H[ImageKit Cloud Storage]
```

### Backend Architecture — MVC + Service Layer

```mermaid
graph TD
    A[Client] --> B[Routes]
    B --> C[Authentication Middleware]
    C --> D[Controllers]
    D --> E[Service Layer]
    D --> F[Models]
    E --> H[ImageKit]
    F --> G[MongoDB]
```

The backend follows a modular MVC-based architecture with a service layer to separate request handling, business logic, database operations, and media storage responsibilities.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite |
| Frontend State Management | React Context API |
| Backend Runtime | Node.js |
| Backend Framework | Express.js 5 |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| Cookie Management | cookie-parser |
| Media Storage | ImageKit |
| File Upload | Multer |
| Environment Configuration | dotenv |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 📂 Project Structure

```text
spotify-backend/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── MusicCard.jsx
│   │   │   ├── MusicPlayer.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── MusicContext.jsx
│   │   ├── pages/
│   │   │   ├── Album.jsx
│   │   │   ├── Albums.jsx
│   │   │   ├── ArtistDashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── music.controller.js
│   ├── models/
│   │   ├── user.model.js
│   │   ├── music.model.js
│   │   └── album.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── music.routes.js
│   ├── middlewares/
│   │   └── auth.middleware.js
│   ├── db/
│   │   └── db.js
│   ├── services/
│   │   └── storage.service.js
│   └── app.js
│
├── postman/
│   └── spotify-backend-api.postman_collection.json
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 🗄️ Database Design

The application uses MongoDB with Mongoose for data modeling and database interactions.

### User Model

Stores user and artist account information.

| Field | Description |
|---|---|
| `username` | Unique username |
| `email` | Unique email address |
| `password` | Hashed password |
| `role` | User role (`user` or `artist`) |

### Music Model

Stores music track information and artist ownership.

| Field | Description |
|---|---|
| `uri` | Music file URL |
| `title` | Track title |
| `artist` | Reference to the artist/user |

### Album Model

Stores album information and associated tracks.

| Field | Description |
|---|---|
| `title` | Album title |
| `musics` | References to music tracks |
| `artist` | Reference to the artist/user |

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ MUSIC : uploads
    USER ||--o{ ALBUM : creates
    ALBUM ||--o{ MUSIC : contains

    USER {
        ObjectId _id PK
        string username UK
        string email UK
        string password
        string role
    }

    MUSIC {
        ObjectId _id PK
        string uri
        string title
        ObjectId artist FK
    }

    ALBUM {
        ObjectId _id PK
        string title
        ObjectId artist FK
    }
```

## 🚀 Installation and Setup

### Prerequisites

- Node.js v20 or higher
- npm
- MongoDB (local installation or MongoDB Atlas)
- ImageKit account

### 1. Clone the Repository

```bash
git clone https://github.com/Komala-L/spotify-backend.git
cd spotify-backend
```

### 2. Install Backend Dependencies

From the root directory:

```bash
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000

MONGODB_URI=mongodb://localhost:27017/spotify-backend

JWT_SECRET=your_strong_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

For MongoDB Atlas, replace the local MongoDB connection string with your Atlas connection string.

### 4. Start the Backend

**Development mode:**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

The backend server runs on the configured port.

### 5. Install Frontend Dependencies

Open a separate terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

From the `frontend` directory:

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal.

> Make sure the backend server is running before using the frontend features that depend on the API.

## 📡 API Documentation

### Base URL

```text
http://localhost:3000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login | No |
| POST | `/auth/logout` | Logout | Yes |

### Music Endpoints

| Method | Endpoint | Description | Authentication | Role |
|---|---|---|---|---|
| POST | `/music/upload` | Upload a music track | Yes | Artist |
| GET | `/music/` | Retrieve music tracks | Yes | User/Artist |

### Album Endpoints

| Method | Endpoint | Description | Authentication | Role |
|---|---|---|---|---|
| POST | `/music/album` | Create an album | Yes | Artist |
| GET | `/music/albums` | Retrieve albums | Yes | User/Artist |
| GET | `/music/albums/:albumId` | Retrieve album details | Yes | User/Artist |

> Endpoint details are based on the backend API structure documented in this repository.

### Postman Collection

The Postman collection is available at:

`postman/spotify-backend-api.postman_collection.json`

Import the collection into Postman to test the backend endpoints.

## 🔄 API Flow

### Request Processing Pipeline

```mermaid
flowchart TD
    A[Client Request] --> B{Route Exists?}
    B -->|No| C[404 Not Found]
    B -->|Yes| D{Authentication Required?}
    D -->|No| E[Controller]
    D -->|Yes| F[Authentication Middleware]
    F --> G{Valid Token?}
    G -->|No| H[401 Unauthorized]
    G -->|Yes| I{Role Required?}
    I -->|No| E
    I -->|Yes| J{Authorized?}
    J -->|No| K[403 Forbidden]
    J -->|Yes| E
    E --> L[Service Layer]
    L --> M[Model / Database]
    M --> N[Response]
```

### Music Upload Flow

```mermaid
sequenceDiagram
    participant Artist
    participant Frontend
    participant API
    participant Middleware
    participant Controller
    participant Storage
    participant Database

    Artist->>Frontend: Select track and metadata
    Frontend->>API: Upload request
    API->>Middleware: Authenticate and authorize
    Middleware->>Controller: Process request
    Controller->>Storage: Upload media
    Storage-->>Controller: Media URL
    Controller->>Database: Save track metadata
    Database-->>Controller: Track record
    Controller-->>Frontend: Response
    Frontend-->>Artist: Display result
```

## 🔒 Security

The backend implements several security practices:

1. **Password Hashing** — Passwords are hashed using bcryptjs.
2. **JWT Authentication** — Authentication using JSON Web Tokens.
3. **Cookie-Based Authentication** — Cookie-based token handling.
4. **Protected Routes** — Middleware restricts access to protected endpoints.
5. **Role-Based Access Control** — Authorization based on user and artist roles.
6. **Environment Variables** — Sensitive configuration is stored outside the source code.
7. **Media Upload Handling** — Media files are handled through the upload and cloud storage integration.

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👩‍💻 Author

**Komala L**

- GitHub: [Komala-L](https://github.com/Komala-L)
- LinkedIn: [LinkedIn Profile](https://linkedin.com/in/komala-l-b23245347/)

---

<div align="center">

**Built with ❤️ using React, Node.js, Express.js and MongoDB.**

</div>