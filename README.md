# Universal POS System (ProSystem)

A modern, full-stack Point of Sale (POS) platform designed for flexibility and performance. Built with a React frontend using a premium glassmorphism design and a robust Node.js/Express backend with PostgreSQL.

## 🚀 Features

- **Modern UI/UX**: Stunning glassmorphism design with dark mode, smooth animations, and responsive layout.
- **Dashboard**: Real-time analytics, sales trends, and inventory alerts.
- **POS Terminal**: Fast and efficient checkout process with cart management and tax calculations.
- **Plugin Architecture**: Extensible backend design to support various business types (Retail, Restaurant, Service, etc.).
- **Inventory Management**: Track stock levels, low stock alerts, and product details.
- **Authentication**: Secure user authentication and role-based access control.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Variables, Flexbox/Grid)
- **Icons**: Emoji / Phosphor Icons (planned)
- **State Management**: React Context / Hooks

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)

## 📂 Project Structure

```
universal-pos-system/
├── backend/            # Node.js + Express API
│   ├── src/
│   │   ├── config/     # Database and app config
│   │   ├── controllers/# Route controllers
│   │   ├── models/     # Sequelize models
│   │   ├── routes/     # API routes
│   │   ├── services/   # Business logic
│   │   └── middleware/ # Auth and error handling
│   └── plugins/        # Extensible plugin modules
│
├── frontend/           # React + Vite Client
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Application views
│   │   ├── services/   # API integration
│   │   └── styles/     # Global styles and themes
│   └── public/         # Static assets
└── README.md           # Project documentation
```

## ⚡ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [PostgreSQL](https://www.postgresql.org/) installed and running

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `backend` directory based on `.env.example`:
```env
PORT=5000
DB_NAME=universal_pos
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=your_jwt_secret
```

Start the backend server:
```bash
npm start
# or for development with nodemon
npm run dev
```

### 2. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
