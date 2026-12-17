# 📚 BookHub – Book Browsing Application

BookHub is a responsive React web application that allows users to explore books, discover top-rated titles, search for books, filter books by reading status, and view detailed information about individual books.

## 🌐 Live Demo

**[Explore BookHub](https://bookhub1-brown.vercel.app)**

## 📸 Application Screenshots

### Login Page
![BookHub Login](./screenshots/login.png)

### Home Page
![BookHub Home](./screenshots/home-top.png)
![BookHub Home](./screenshots/home-books.png)

### Bookshelves Page
![BookHub Bookshelves](./screenshots/bookshelves.png)

## 🚀 Features

- **User Authentication:** Login using username and password.
- **Protected Routes:** Restrict access to authenticated users.
- **Home Page:** Display top-rated books.
- **Bookshelves:** Browse books by reading status.
- **Search Books:** Search for books by title or author.
- **Book Details:** View book information, author details, and ratings.
- **Logout:** Log out and remove authentication tokens.
- **Responsive Design:** Supports desktop, tablet, and mobile devices.
- **API Integration:** Fetch book data from REST APIs.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- JSX
- HTML5
- CSS3
- React Router DOM
- React Hooks
- REST API
- Fetch API
- js-cookie
- Vite

## 📂 Project Structure

```text
BookHub/
├── public/
├── screenshots/
│   ├── login.png
│   ├── home-top.png
|   ├── home-books.png
│   └── bookshelves.png
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── LoginRoute/
│   │   ├── HomeRoute/
│   │   ├── BookshelvesRoute/
│   │   ├── BookDetailsRoute/
│   │   ├── BookCard/
│   │   ├── ProtectedRoute/
│   │   └── NotFound/
│   ├── constants/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── endpoints.js
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Shivanienugu/BookHub.git
```

### 2. Navigate to the project folder

```bash
cd BookHub
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local URL displayed in your terminal.

## 🔐 Authentication

The application uses JWT-based authentication.

Users must log in to access protected pages. The authentication token is stored using cookies.

## 🌐 API Integration

The application communicates with REST APIs to retrieve:

- User authentication details.
- Top-rated books.
- Bookshelf information.
- Individual book details.

## 📱 Responsive Design

The application is designed to work across:

- Desktop computers
- Tablets
- Mobile devices

## 🚀 Deployment

The application is deployed using **Vercel** and integrated with GitHub for continuous deployment.

Every push to the connected production branch can automatically trigger a new deployment.

**Live Website:** https://bookhub1-brown.vercel.app

## 🎯 Learning Outcomes

Through this project, I practiced:

- React functional components and class components.
- React Hooks: useState, useEffect, useParams, useNavigate, and useLocation.
- React Router and navigation.
- API integration using Fetch API.
- JWT authentication and protected routes.
- Conditional rendering.
- Search and filtering functionality.
- Responsive web design.
- Deploying React applications using Vercel.
- Version control using Git and GitHub.

## 👩‍💻 Author

Developed as an individual React project to practice frontend development, API integration, authentication, and responsive web application development.