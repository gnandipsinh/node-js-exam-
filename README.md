# Node.js User Management & Authentication API

A RESTful backend API built with **Node.js**, **Express.js**, and **MongoDB** for user management and **JWT-based authentication** (Registration, Login, Token Verification, Update, Logout, and Delete).

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JSON Web Tokens (JWT - Bearer Token)
- **Deployment:** Render
- **API Testing:** Postman

---

## Base URL

- **Production (Live):** `https://node-js-exam-zc9p.onrender.com`
- **Local:** `http://localhost:5000`

---

## API Endpoints Overview

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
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
  "Email": "jadu123456789@example.com",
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
    "Email": "jadu123456789@example.com",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "_id": "6b36316bec084c9a74e8a882",
    "createdAt": "2026-12-31T10:41:47.100Z",
    "updatedAt": "2026-12-31T10:41:47.100Z",
    "__v": 0
  }
}
```

**Postman Screenshot:**

<img width="1918" height="956" alt="Screenshot 2026-12-31 161216" src="https://github.com/user-attachments/assets/40e89040-b564-4ff8-9145-339e2708da4c" />


---

### 2. Get All Users
- **Endpoint:** `GET /user/AllUser`
- **Status Code:** `200 OK`

**Response:**
```json
{
  "success": true,
  "message": "All user data",
  "Total": 2,
  "users": [
    {
      "_id": "6b33a8dc77e459dee8334364",
      "Name": "jay hoo",
      "Email": "jadu@12345",
      "Address": "Bhavnagar gujrat",
      "Phone": 7990029329,
      "isVerified": false,
      "createdAt": "2026-12-29T12:34:36.374Z",
      "updatedAt": "2026-12-29T12:38:52.803Z",
      "__v": 2
    },
    {
      "_id": "6b36316bec084c9a74e8a882",
      "Name": "jay hoo",
      "Email": "jadu123456789@example.com",
      "Address": "Bhavnagar gujrat",
      "Phone": 7990029329,
      "isVerified": false,
      "createdAt": "2026-12-31T10:41:47.100Z",
      "updatedAt": "2026-12-31T10:41:47.100Z",
      "__v": 0
    }
  ]
}
```

**Postman Screenshot:**

<img width="1919" height="979" alt="Screenshot 2026-12-31 161303" src="https://github.com/user-attachments/assets/ad14efb1-3ef5-443a-89a4-a5bbcf0f3695" />

---

### 3. Login User
- **Endpoint:** `POST /user/Login`
- **Status Code:** `200 OK`

**Request Body:**
```json
{
  "Email": "jadu123456789@example.com",
  "Password": "gm@123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "user logged in successfully",
  "user": {
    "_id": "6b36316bec084c9a74e8a882",
    "Name": "jay hoo",
    "Email": "jadu123456789@example.com",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "createdAt": "2026-12-31T10:41:47.100Z",
    "updatedAt": "2026-12-31T10:45:36.593Z",
    "__v": 1
  },
  "token": "<JWT_TOKEN>"
}
```

**Postman Screenshot:**
<img width="1919" height="980" alt="Screenshot 2026-12-31 161551" src="https://github.com/user-attachments/assets/059245d4-ef34-454f-b01f-2c6fac95db42" />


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
    "_id": "6b36316bec084c9a74e8a882",
    "Name": "jay hoo",
    "Email": "jadu123456789@example.com",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "createdAt": "2026-12-31T10:41:47.100Z",
    "updatedAt": "2026-12-31T10:45:36.593Z",
    "__v": 1
  }
}
```

**Postman Screenshot:**

<img width="1919" height="942" alt="Screenshot 2026-12-31 161647" src="https://github.com/user-attachments/assets/5af8570e-cda6-4690-8266-2a257c327d19" />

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
    "_id": "6b3632f5ec084c9a74e8a886",
    "Name": "jay hoo",
    "Email": "jadu123456789@example.com",
    "Address": "Bhavnagar gujrat",
    "Phone": 7990029329,
    "isVerified": false,
    "createdAt": "2026-12-31T10:48:21.902Z",
    "updatedAt": "2026-12-31T10:49:15.409Z",
    "__v": 1
  }
}
```

**Postman Screenshot:**

<img width="1919" height="968" alt="Screenshot 2026-12-31 161930" src="https://github.com/user-attachments/assets/46907a6c-05ea-41b0-a657-9e848fdb800b" />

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

**Postman Screenshot:**

<img width="1915" height="947" alt="Screenshot 2026-12-31 162057" src="https://github.com/user-attachments/assets/254d9c07-add3-4db4-bd76-788da45d670c" />

---

### 7. Delete User
- **Endpoint:** `DELETE /user/delete`
- **Authorization:** `Bearer <JWT_TOKEN>`
- **Status Code:** `200 OK`

**Response:**
```json
{
  "success": true,
  "message": "user delete successfully"
}
```

**Postman Screenshot:**


<img width="1919" height="942" alt="Screenshot 2026-12-31 161739" src="https://github.com/user-attachments/assets/e59f0d52-580b-4dd6-bc7e-12ca1cc77b8e" />

---

## Getting Started

### 1. Clone the Repository
```bash
git clone [https://github.com/gnandipsinh/](https://github.com/gnandipsinh/)<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 4. Start the Server
```bash
npm start
```
Server will run at: `http://localhost:5000`

---

## API Testing
All API endpoints are tested using **Postman** against both local and live Render deployments.

---

## Author

**Gnandipsinh Gohil**
- GitHub: [https://github.com/gnandipsinh](https://github.com/gnandipsinh)
- LinkedIn: [https://www.linkedin.com/in/gnandipsinh-gohil/](https://www.linkedin.com/in/gnandipsinh-gohil/)
- Portfolio: [https://gnandipsinh-portfolio.vercel.app/](https://gnandipsinh-portfolio.vercel.app/)

⭐ If you like this project, don't forget to give it a star!
