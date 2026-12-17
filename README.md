🎓 Online Exam System

<p align="center">
<strong>A Full-Stack Online Examination Platform</strong>
</p>

<p align="center">
A modern web-based examination management application built with React, Node.js, Express, and MongoDB.
</p>

<p align="center">
<img src="https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white" alt="React" />
<img src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/Express-4.18-black?logo=express&logoColor=white" alt="Express" />
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
<img src="https://img.shields.io/badge/TailwindCSS-3.3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
<img src="https://img.shields.io/badge/License-Not%20Specified-lightgrey" alt="License" />
</p>

<p align="center">
<a href="#-overview">Overview</a> •
<a href="#-features">Features</a> •
<a href="#-technology-stack">Tech Stack</a> •
<a href="#-installation--setup">Installation</a> •
<a href="#-project-structure">Structure</a> •
<a href="#-contributing">Contributing</a>
</p>

📌 Table of Contents

<details open>
<summary><strong>Explore Documentation</strong></summary>

Overview
Features
Technology Stack
Application Architecture
Project Structure
Installation & Setup
Environment Configuration
Running the Application
Production Build
Available Commands
Security
Troubleshooting
Contributing
Future Improvements
Author

</details>

🚀 Overview

Online Exam System is a full-stack web application designed to provide a digital platform for conducting and managing online examinations.

The project follows a client-server architecture:

The frontend provides the user interface and application experience.
The backend manages API requests, application logic, authentication, and data operations.
MongoDB stores application data.
Email services support OTP-based verification.

The application is developed using the MERN ecosystem with additional libraries for data visualization, PDF generation, file uploads, and validation.

🎯 Project Goals
Simplify digital examination management.
Provide a responsive web-based examination interface.
Support secure authentication workflows.
Manage application data using MongoDB.
Provide tools for data visualization and document generation.
✨ Features

The following capabilities are supported by the project's technology and documented configuration.

🔐 Authentication & Security
JWT-based authentication.
Password hashing using bcryptjs.
Email OTP verification support.
Environment-based configuration for sensitive credentials.
Request validation using Express Validator.
📊 Frontend & User Interface
React-based component architecture.
Client-side navigation with React Router.
Responsive styling with Tailwind CSS.
HTTP communication using Axios.
Notifications using React Hot Toast.
Icon libraries for interface elements.
📈 Data Visualization & Reporting
Chart.js integration.
Recharts integration.
PDF generation using jsPDF.
PDF table generation using jsPDF AutoTable.
📁 Backend & File Management
REST API development using Express.
MongoDB integration using Mongoose.
File upload handling using Multer.
CSV parsing support.
Email delivery using Nodemailer.
🛠 Technology Stack
Frontend
Technology	Purpose
React 18	UI development
Vite	Development server and build tool
Tailwind CSS	Styling
React Router DOM	Application routing
Axios	HTTP requests
React Hot Toast	Notifications
React Icons	Icons
Heroicons	UI icons
Chart.js	Data visualization
Recharts	React charts
jsPDF	PDF generation
jsPDF AutoTable	PDF tables
Backend
Technology	Purpose
Node.js	JavaScript runtime
Express.js	Backend framework
MongoDB	NoSQL database
Mongoose	Database object modeling
JSON Web Token	Authentication
bcryptjs	Password hashing
Nodemailer	Email delivery
Multer	File uploads
CSV Parser	CSV processing
Express Validator	Request validation
CORS	Cross-origin request handling
dotenv	Environment configuration
🏗 Application Architecture

The application uses a client-server architecture.

mermaid
flowchart TD
    A["👤 User"] --> B["React Frontend"]
    B --> C["React Router"]
    C --> D["Axios HTTP Client"]
    D --> E["Express REST API"]
    E --> F["Authentication & Validation"]
    F --> G["Application Logic"]
    G --> H[("MongoDB Database")]
    G --> I["Email Service"]
    G --> J["File Upload & CSV Processing"]
    E --> K["JSON API Response"]
    K --> D
    D --> B

Architecture Components
Client: React handles the user interface and navigation.
API communication: Axios sends HTTP requests to the backend.
Server: Express processes API requests.
Authentication: JWT and bcryptjs support authentication and password security.
Database: Mongoose connects the backend to MongoDB.
Additional services: Nodemailer, Multer, and CSV Parser support email and file operations.
📂 Project Structure
text
Online-Exam-system/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/
│   ├── uploads/
│   │   └── .gitkeep
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md

Note: The structure above highlights the main project directories and configuration files. Additional source files and folders are maintained within the respective client and server directories.
💻 Installation & Setup

Follow these steps to run the project locally.

1. Prerequisites

Make sure the following software is installed:

Requirement	Version
Node.js	18 or later
npm	10 or later
MongoDB	Local installation or MongoDB Atlas
Git	Latest stable version

Check your installed versions:

bash
node --version
npm --version
git --version

2. Clone the Repository
bash
git clone https://github.com/aatishsharma441/Online-Exam-system.git


Navigate into the project directory:

bash
cd Online-Exam-system

3. Install Backend Dependencies
bash
cd server
npm install

4. Install Frontend Dependencies

Open another terminal or navigate back to the project root:

bash
cd ../client
npm install

⚙️ Environment Configuration

Environment variables are used to configure database connectivity, authentication, email services, and application settings.

Backend Environment Variables

Create a .env file inside the server/ directory.

File: server/.env

env
# Database Configuration
MONGO_URI=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_strong_jwt_secret

# Server Configuration
NODE_ENV=development
PORT=5000

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Email Configuration
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_password

Environment Variable Description
Variable	Description
MONGO_URI	MongoDB connection string
JWT_SECRET	Secret used for JWT signing
NODE_ENV	Application environment
PORT	Backend server port
FRONTEND_URL	Frontend application URL
EMAIL_HOST	SMTP server hostname
EMAIL_PORT	SMTP server port
EMAIL_USER	SMTP username
EMAIL_PASS	SMTP password or app password
📧 Email OTP Configuration

The backend uses email OTP verification.

To enable email delivery:

Configure a valid SMTP provider.
Add the correct SMTP hostname.
Set the SMTP port.
Configure your email account credentials.
Restart the backend server.
Security Note: Never upload your .env file, database credentials, email passwords, or JWT secrets to GitHub.
▶️ Running the Application

The frontend and backend run independently during development.

Start the Backend

Open a terminal:

bash
cd server
npm run dev


The backend runs on the configured port:

text
http://localhost:5000

Start the Frontend

Open another terminal:

bash
cd client
npm run dev


Vite starts the frontend development server:

text
http://localhost:5173

Development Configuration

The frontend is configured to proxy /api requests to:

text
http://127.0.0.1:5000


Make sure the backend is running before using API-dependent frontend functionality.

🚀 Production Build

To prepare the application for production:

Step 1: Build the Frontend
bash
cd client
npm run build


This generates the optimized frontend build.

Step 2: Start the Backend
bash
cd ../server
npm start


The project is configured to build the frontend and serve it from the backend in production.

Ensure that production environment variables, database connectivity, and frontend configuration are properly configured before deployment.

📜 Available Commands
Frontend Commands

Run these commands inside client/.

Command	Description
npm install	Install dependencies
npm run dev	Start Vite development server
npm run build	Build production frontend
npm run preview	Preview production build
Backend Commands

Run these commands inside server/.

Command	Description
npm install	Install backend dependencies
npm run dev	Start backend with Node watch mode
npm start	Start backend server
🔒 Security

Security considerations for this project:

Keep environment variables private.
Use strong JWT secrets.
Hash passwords before storing them.
Validate incoming API requests.
Configure CORS for trusted frontend origins.
Use secure SMTP credentials.
Avoid committing uploaded sensitive files.
Use HTTPS in production deployments.
Keep dependencies updated.
🐛 Troubleshooting

<details>
<summary><strong>MongoDB connection error</strong></summary>

Check the following:

MongoDB service is running.
MONGO_URI is correctly configured.
Your MongoDB Atlas network access allows the connection.
Database credentials are correct.

</details>

<details>
<summary><strong>Frontend cannot communicate with backend</strong></summary>

Confirm the backend is running.
Verify the backend port.
Check the Vite API proxy configuration.
Check browser console and network errors.
Verify CORS and frontend URL configuration.

</details>

<details>
<summary><strong>Email OTP is not being delivered</strong></summary>

Verify SMTP hostname and port.
Check email credentials.
Confirm your email provider allows SMTP authentication.
Check spam and junk folders.
Review backend logs for email errors.

</details>

<details>
<summary><strong>Dependencies installation problems</strong></summary>

Try:

bash
npm cache verify
npm install


If the problem persists, check your Node.js and npm versions.

</details>

🤝 Contributing

Contributions are welcome!

If you would like to improve the project:

Fork this repository.
Create a new branch.
Make your changes.
Test your changes locally.
Commit your work.
Push your branch.
Open a Pull Request.

Example:

bash
git checkout -b feature/new-feature

git add .

git commit -m "Add new feature"

git push origin feature/new-feature

🔮 Future Improvements

Potential improvements for the project include:

Comprehensive automated testing.
Improved examination analytics.
More detailed reporting dashboards.
Enhanced accessibility.
Docker-based deployment.
CI/CD integration.
API documentation.
Improved monitoring and logging.
Additional security hardening.
👨‍💻 Author

Aatish Sharma

GitHub: @aatishsharma441

Project Repository:

Online Exam System

⭐ Support the Project

If you find this project useful, consider giving it a star ⭐ on GitHub.

Your support and contributions help improve the project!

<p align="center">
<strong>Built with ❤️ using React, Node.js, Express, and MongoDB.</strong>
</p>

<p align="center">
© Online Exam System
</p>
