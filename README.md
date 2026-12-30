<img width="1919" height="1014" alt="add-user" src="https://github.com/user-attachments/assets/c77d368a-427c-48d8-abcd-7398a19219ac" />
<img width="1919" height="933" alt="all-user" src="https://github.com/user-attachments/assets/27a4387d-bf36-4902-b63b-dae24127d3ba" />
<img width="1919" height="959" alt="delete-user" src="https://github.com/user-attachments/assets/f4ee0a78-53bd-4f98-9b22-d0b19b771dac" />
<img width="1919" height="941" alt="logout-user" src="https://github.com/user-attachments/assets/59eea14f-eb3d-4ad8-9697-720333c93ba0" />
<img width="1919" height="951" alt="update-user" src="https://github.com/user-attachments/assets/e8123341-318b-4e59-8165-2715f140b202" />
<img width="1916" height="976" alt="auth-login" src="https://github.com/user-attachments/assets/b9cc65ca-bbf3-4b1f-ac67-63353e206e27" />
<img width="1919" height="965" alt="login-user" src="https://github.com/user-attachments/assets/35b7b0fa-09c0-410a-95be-1aee66e58bea" />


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
   git clone https://github.com/gnandipsinh/<your-repo-name>.git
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
