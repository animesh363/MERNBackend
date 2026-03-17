# Student Management System — Backend API

REST API for managing students with admin authentication. Built with Node.js, Express, and MongoDB. Deployed and live on Render.

🚀 **Live API:** `https://mernbackend-pv6r.onrender.com` &nbsp;|&nbsp; 🐙 **Repo:** `https://github.com/animesh363/MERNBackend`

---

## Stack

`Node.js` `Express.js` `MongoDB` `Mongoose` `JWT` `Render`

---

## What Admin Can Do

| Action | Method | Endpoint | Auth Required |
|--------|--------|----------|---------------|
| Register | `POST` | `/api/admin/register` | ❌ |
| Login | `POST` | `/api/admin/login` | ❌ |
| Add Student | `POST` | `/api/students/` | ✅ |
| View All Students | `GET` | `/api/students/` | ✅ |
| View One Student | `GET` | `/api/students/:id` | ✅ |
| Update Student | `PUT` | `/api/students/:id` | ✅ |
| Delete Student | `DELETE` | `/api/students/:id` | ✅ |

> ✅ routes require `Authorization: Bearer <token>` in the request header.

---

## Project Structure

```
├── index.js
├── config/db.js
├── models/
│   ├── adminModel.js
│   └── studentModel.js
├── controllers/
│   ├── adminController.js
│   └── studentController.js
├── routes/
│   ├── adminRoute.js
│   └── studentRoute.js
└── middleware/auth.js
```

---

## Run Locally

```bash
git clone https://github.com/yourusername/student-management.git
cd student-management
npm install
node index.js
```

> Requires MongoDB running locally on `mongodb://localhost:27017`

---

## Deployed on Render

This API is live and publicly accessible via Render (free tier).

- Platform: [render.com](https://render.com)
- Base URL: `https://mernbackend-pv6r.onrender.com`
- All endpoints work the same as local — just swap `localhost:8080` with the live URL

> ⚠️ Render free tier spins down after inactivity. First request may take 30–60 seconds to wake up.

---

## How Auth Works

```
1. POST /api/admin/login       →  server returns JWT token
2. Copy the token from response
3. Add to every protected request header:
   Authorization: Bearer <your_token>
4. Token expires in 1 day — login again to refresh
```

---

## Testing with Postman

### Setup
- Download Postman from [postman.com](https://www.postman.com)
- Set `Content-Type: application/json` in Headers for all requests
- Use **Body → raw → JSON** when sending data

---

### 1. Register Admin
```
Method  : POST
URL     : https://your-render-link.onrender.com/api/admin/register
Body    : raw → JSON
```
```json
{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "your_password"
}
```

---

### 2. Login → Get Token
```
Method  : POST
URL     : https://your-render-link.onrender.com/api/admin/login
Body    : raw → JSON
```
```json
{
  "email": "your@email.com",
  "password": "your_password"
}
```
Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
> 🔴 Copy this token — paste it in the `Authorization` header for all steps below.

---

### 3. Add Student
```
Method  : POST
URL     : https://your-render-link.onrender.com/api/students/
Headers : Authorization: Bearer <your_token>
Body    : raw → JSON
```
```json
{
  "name": "Student Name",
  "email": "student@email.com",
  "phone": "9876543210",
  "course": "Computer Science",
  "age": 20,
  "address": "City, India"
}
```

---

### 4. Get All Students
```
Method  : GET
URL     : https://your-render-link.onrender.com/api/students/
Headers : Authorization: Bearer <your_token>
```

---

### 5. Update Student
```
Method  : PUT
URL     : https://your-render-link.onrender.com/api/students/<student_id>
Headers : Authorization: Bearer <your_token>
Body    : raw → JSON
```
```json
{
  "course": "Data Science",
  "age": 21
}
```
> Copy `_id` from the Get All Students response and paste it in the URL.

---

### 6. Delete Student
```
Method  : DELETE
URL     : https://your-render-link.onrender.com/api/students/<student_id>
Headers : Authorization: Bearer <your_token>
```

---

## Common Errors

| Code | Reason | Fix |
|------|--------|-----|
| `401` | Missing or invalid token | Login again, use fresh token |
| `403` | Not an admin | Use admin account |
| `400` | Duplicate email or missing fields | Check request body |
| `404` | Student not found | Verify the `_id` |

---

Made by **Animesh** — building in public 🚀
