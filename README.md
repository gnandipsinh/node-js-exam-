# Node.js User Management & Authentication API

A RESTful backend API built with **Node.js**, **Express.js**, and **MongoDB** for user management and JWT-based authentication (Registration, Login, Token Verification, Update, Logout, and Delete).

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JSON Web Tokens (JWT - Bearer Token)
- **API Testing:** Postman

---

## Base URL

```text
http://localhost:5000
```

---

## API Endpoints Overview

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/user/add` | No | Register a new user |
| `GET` | `/user/AllUser` | No | Fetch all registered users |
| `POST` | `/user/Login` | No | Authenticate user and receive JWT token |
| `GET` | `/user/authLogin` | Yes (Bearer) | Verify authenticated user via JWT |
| `PATCH` | `/user/update` | Yes (Bearer) | Update authenticated user's details |
| `GET` | `/user/logOut` | Yes (Bearer) | Log out the authenticated user |
| `DELETE` | `/user/delete` | Yes (Bearer) | Delete the authenticated user |

---

## API Documentation & Postman Screenshots

### 1. Add User (Register)
- **Endpoint:** `POST /user/add`
- **Status Code:** `201 Created`

**Request Body:**
```json
{
  "Name": "jay hoo",
  "Email": "jadu@12345",
  "Password": "gm@123",
  "Role": "user",
  "Address": "Bhavnagar gujrat",
  "Phone": "7990029329"
}
```

**Response:**
```json
{
  "success": true,
  "message": "new User added",
  "user": {
    "Name": "jay hoo",
    "Email": "jadu@12345",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "_id": "6b33a8dc77e459dee8334364",
    "createdAt": "2026-12-29T12:34:36.374Z",
    "updatedAt": "2026-12-29T12:34:36.374Z",
    "__v": 0
  }
}
```

**Screenshot:**
![Add User](./screenshots/add-user.png)

---

### 2. Get All Users
- **Endpoint:** `GET /user/AllUser`
- **Status Code:** `200 OK`

**Response:**
```json
{
  "success": true,
  "message": "All user data",
  "Total": 1,
  "users": [
    {
      "_id": "6b33a8dc77e459dee8334364",
      "Name": "jay hoo",
      "Email": "jadu@12345",
      "Address": "Bhavnagar gujrat",
      "Phone": 7990029329,
      "isVerified": false,
      "createdAt": "2026-12-29T12:34:36.374Z",
      "updatedAt": "2026-12-29T12:34:36.374Z",
      "__v": 0
    }
  ]
}
```

**Screenshot:**
![All Users](./screenshots/all-user.png)

---

### 3. Login User
- **Endpoint:** `POST /user/Login`
- **Status Code:** `200 OK`

**Request Body:**
```json
{
  "Email": "jadu@12345",
  "Password": "gm@123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "user logged in successfully",
  "user": {
    "_id": "6b33a8dc77e459dee8334364",
    "Name": "jay hoo",
    "Email": "jadu@12345",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "createdAt": "2026-12-29T12:34:36.374Z",
    "updatedAt": "2026-12-29T12:34:46.290Z",
    "__v": 1
  },
  "token": "<JWT_TOKEN>"
}
```

**Screenshot:**
![Login User](./screenshots/login-user.png)

---

### 4. Auth Login (Verify Token)
- **Endpoint:** `GET /user/authLogin`
- **Authorization:** `Bearer <JWT_TOKEN>`
- **Status Code:** `200 OK`

**Response:**
```json
{
  "success": true,
  "message": "auth login successfully",
  "user": {
    "_id": "6b33a8dc77e459dee8334364",
    "Name": "jay hoo",
    "Email": "jadu@12345",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "createdAt": "2026-12-29T12:34:36.374Z",
    "updatedAt": "2026-12-29T12:34:46.290Z",
    "__v": 1
  }
}
```

**Screenshot:**
![Auth Login](./screenshots/auth-login.png)

---

### 5. Update User
- **Endpoint:** `PATCH /user/update`
- **Authorization:** `Bearer <JWT_TOKEN>`
- **Status Code:** `200 OK`

**Response:**
```json
{
  "success": true,
  "message": "user data updated successfully",
  "user": {
    "_id": "6b33a8dc77e459dee8334364",
    "Name": "jay hoo",
    "Email": "jadu@12345",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "createdAt": "2026-12-29T12:34:36.374Z",
    "updatedAt": "2026-12-29T12:38:03.679Z",
    "__v": 1
  }
}
```

**Screenshot:**
![Update User](./screenshots/update-user.png)

---

### 6. Logout User
- **Endpoint:** `GET /user/logOut`
- **Authorization:** `Bearer <JWT_TOKEN>`
- **Status Code:** `200 OK`

**Response:**
```json
{
  "success": true,
  "message": "user logout successfully"
}
```

**Screenshot:**
![Logout User](./screenshots/logout-user.png)

---

### 7. Delete User
- **Endpoint:** `DELETE /user/delete`
- **Authorization:** `Bearer <JWT_TOKEN>`
- **Status Code:** `200 OK` (or `401 Unauthorized` if token is missing/invalid)

**Error Response Example (`401 Unauthorized`):**
```json
{
  "message": "User or token not found"
}
```

**Screenshot:**
![Delete User](./screenshots/delete-user.png)

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/gnandipsinh/](https://github.com/gnandipsinh/)<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
