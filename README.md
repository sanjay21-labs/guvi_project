# Guvi Internship Project - Full-Stack Authentication System
A comprehensive full-stack web application developed as part of a Guvi internship. This project demonstrates a robust, multi-database architecture for handling user authentication, profile management, and session handling, packaged within a premium, modern, dark-mode user interface.
## 🚀 Features
* **Premium User Interface:** A sleek, responsive, and animated dark-mode aesthetic built using modern web design principles and Bootstrap.
* **Secure User Authentication:**
    * User registration with data stored securely in **MySQL**.
    * Login functionality with password verification.
* **Dynamic User Profiles:**
    * Profile data management and storage utilizing **MongoDB** for flexible document handling.
    * Users can view and update their profile details.
* **Session Management:**
    * Lightning-fast session handling and caching using **Redis**.
* **Asynchronous Operations:**
    * Smooth, non-blocking user experiences with frontend-backend communication handled via **jQuery AJAX**.
* **Clean Architecture:**
    * Strict separation of concerns (HTML, CSS, JS, PHP).
## 🛠️ Technology Stack
* **Frontend:**
    * HTML5
    * CSS3 (Custom animations & styling)
    * JavaScript (Vanilla JS & jQuery)
    * Bootstrap (Responsive layout)
* **Backend:**
    * PHP (Core server-side logic)
* **Databases & Caching:**
    * **MySQL:** Relational database for structured user registration data.
    * **MongoDB:** NoSQL database for flexible user profile data.
    * **Redis:** In-memory data structure store for session management.
* **Deployment (AWS):**
    * Designed for deployment on an AWS EC2 instance with an integrated LAMP/LEMP stack + MongoDB and Redis.
## 📂 Project Structure
```text
├── css/             # Stylesheets for the application
├── js/              # Client-side JavaScript and AJAX logic
├── php/             # Server-side PHP scripts (login, register, profile handling)
├── vendor/          # Composer dependencies (e.g., MongoDB, Redis clients)
├── index.html       # Landing page
├── login.html       # Login page
├── register.html    # Registration page
├── profile.html     # User profile dashboard
├── composer.json    # PHP dependency definitions
└── README.md        # Project documentation
⚙️ Setup & Installation
Prerequisites
A web server (Apache/Nginx)
PHP 7.4+ (with mysqli, mongodb, and redis extensions enabled)
MySQL Server
MongoDB Server
Redis Server
Composer (for PHP dependencies)
Local Development
Clone the repository to your web server's root directory (e.g., htdocs or /var/www/html).
Run composer install to install necessary PHP dependencies.
Database Configuration:
Create a MySQL database and update the connection details in the relevant PHP files within the php/ directory.
Ensure MongoDB and Redis are running locally or update the connection URIs in the PHP scripts.
Access the application via your local web server (e.g., http://localhost/guvi-project).
☁️ Deployment
This project is configured and has been successfully deployed to an AWS EC2 instance. Key deployment steps included:

Setting up the EC2 instance with necessary security groups.
Installing PHP, Apache/Nginx, MySQL, MongoDB, and Redis.
Configuring database connections for the production environment.
📝 License
This project is for educational purposes as part of the Guvi internship program.
