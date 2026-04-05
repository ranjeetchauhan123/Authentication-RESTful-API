# 🔐 Authentication RESTful API

A complete authentication system built using **Node.js, Express, MongoDB, and JWT**. This project includes secure user registration, email verification, login, access & refresh tokens, protected routes, password update, and logout with token blacklisting.

---

## 🚀 Features

* ✅ User Registration with Email Verification
* ✅ Secure Login System (JWT आधारित)
* ✅ Access Token (short expiry)
* ✅ Refresh Token (long expiry)
* ✅ Protected Routes (JWT Middleware)
* ✅ Profile Access (only authenticated users)
* ✅ Logout with Token Blacklisting
* ✅ Update Password Functionality
* ✅ Image Upload (Multer)
* ✅ Email भेजने के लिए Nodemailer

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Authentication:** JWT (jsonwebtoken)
* **Password Hashing:** bcrypt
* **File Upload:** multer
* **Email Service:** nodemailer
* **Templating:** EJS

---

## 📦 Dependencies

```json
{
  "bcrypt": "^6.0.0",
  "body-parser": "^2.2.2",
  "dotenv": "^17.3.1",
  "ejs": "^5.0.1",
  "express": "^5.2.1",
  "jsonwebtoken": "^9.0.3",
  "mongoose": "^9.3.3",
  "multer": "^2.1.1",
  "nodemailer": "^8.0.4",
  "randomstring": "^1.3.1"
}
```

---

## ⚙️ Environment Variables

Create a `.env` file in root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

---


## 🔑 Authentication Flow

1. User registers → verification email sent
2. User verifies account
3. User logs in → receives access + refresh token
4. Access token used for protected routes
5. Refresh token used to generate new access token
6. Logout → token blacklisted

---

## 🧪 Testing

* All APIs tested using **Postman**
* Use header:

```
Authorization: Bearer <token>
```

---

## 🔐 Security Practices

* Passwords hashed using bcrypt
* JWT based authentication
* Token expiration handling
* Refresh token mechanism
* Token blacklisting on logout
* Sensitive data not exposed in response

---


## 👨‍💻 Author

**Ranjeet Chauhan**

---


🔥 Feel free to use and improve this project!
