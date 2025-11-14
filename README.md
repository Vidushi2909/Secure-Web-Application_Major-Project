# Secure Web Authentication Application

A full-stack web application demonstrating secure user authentication with comprehensive security measures against common web vulnerabilities.

## 🔐 Features

- User Registration (Signup)
- User Authentication (Login)
- Protected Dashboard
- Session Management
- Secure Logout

## 🛡️ Security Implementations

### 1. Password Hashing
- Uses **bcrypt** algorithm with salt
- Passwords never stored in plain text
- Industry-standard 10 salt rounds

### 2. SQL Injection Prevention
- Parameterized queries with placeholders
- User input treated as data, not SQL code
- Prevents unauthorized database access

### 3. XSS (Cross-Site Scripting) Prevention
- Input sanitization function
- Escapes special characters
- Prevents malicious script execution

### 4. Input Validation
- Client-side validation for user experience
- Server-side validation for security
- Email format checking
- Password strength requirements

### 5. Session Management
- Express-session for secure sessions
- Protected routes requiring authentication
- Session verification on dashboard access
- Secure logout functionality

## 🚀 Technologies Used

**Frontend:**
- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API

**Backend:**
- Node.js
- Express.js
- bcrypt
- express-session

**Database:**
- SQLite3

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## ⚙️ Installation

1. **Clone the repository**
```bash
   git clone https://github.com/YOUR_USERNAME/secure-web-authentication.git
   cd secure-web-authentication
```

2. **Install dependencies**
```bash
   npm install
```

3. **Start the server**
```bash
   node server.js
```

4. **Access the application**
   - Open browser and navigate to: `http://localhost:3000/signup.html`

## 📁 Project Structure
```
secure-web-authentication/
├── signup.html          # User registration page
├── login.html           # User login page
├── dashboard.html       # Protected user dashboard
├── signup.js            # Signup validation and logic
├── login.js             # Login validation and logic
├── server.js            # Express server and API endpoints
├── style.css            # Application styling
├── package.json         # Project dependencies
└── README.md            # Project documentation
```

## 🧪 Testing Security Features

### Test SQL Injection Prevention
Try entering this in email field: `' OR '1'='1' --`
- Result: Input rejected by validation

### Test XSS Prevention
Try entering this as username: `<script>alert('XSS')</script>`
- Result: Script sanitized and displayed as text

### Test Unauthorized Access
Try accessing dashboard without logging in
- Result: Automatic redirect to login page

## 🔒 Security Best Practices Implemented

- ✅ OWASP Top 10 compliance
- ✅ Defense in depth strategy
- ✅ Never trust user input principle
- ✅ Principle of least privilege
- ✅ Secure by design approach

## 📚 Learning Outcomes

This project demonstrates:
- Full-stack web development
- Secure coding practices
- Authentication mechanisms
- Database operations
- API development
- Security vulnerability prevention

## 🚧 Future Enhancements

- [ ] Two-Factor Authentication (2FA)
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Rate limiting for login attempts
- [ ] HTTPS implementation
- [ ] OAuth integration (Google, GitHub)

## 📝 License

This project is open source and available for educational purposes.

## 👤 Author

Vidushi Gupta
- GitHub: https://github.com/Vidushi2909

## 🙏 Acknowledgments

- Built as part of Cybersecurity Major Project
- Implements OWASP security guidelines
- Follows Node.js security best practices

---

**⚠️ Note:** This is an educational project. For production use, additional security measures like HTTPS, rate limiting, and environment variables should be implemented.
```
