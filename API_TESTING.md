# API Testing Guide

Test the Virtual Interview Simulator API using curl or Postman

## Base URL
`http://localhost:5000/api`

## Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

## Endpoints Reference

### 🔐 AUTH ENDPOINTS

#### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "confirmPassword": "Password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

Response includes `token` - save this for other requests!

#### Get Current User (Protected)
```bash
curl -X GET http://localhost:5000/api/auth/current-user \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 📚 QUESTION ENDPOINTS

#### Get All Questions
```bash
curl -X GET "http://localhost:5000/api/questions?category=HR&difficulty=Easy&limit=10"
```

#### Get Random Questions
```bash
curl -X GET "http://localhost:5000/api/questions/random?category=Technical&difficulty=Medium&count=5"
```

#### Get Question by ID
```bash
curl -X GET http://localhost:5000/api/questions/QUESTION_ID
```

#### Get Categories
```bash
curl -X GET http://localhost:5000/api/questions/categories
```

#### Get Companies
```bash
curl -X GET http://localhost:5000/api/questions/companies
```

#### Create Question (Protected - Admin)
```bash
curl -X POST http://localhost:5000/api/questions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "category": "HR",
    "difficulty": "Easy",
    "company": "General",
    "question": "Tell me about yourself",
    "expectedAnswer": "Brief professional summary",
    "hints": ["Start with name", "Mention experience"],
    "timeLimit": 120
  }'
```

---

### 📊 RESULT ENDPOINTS

#### Submit Interview (Protected)
```bash
curl -X POST http://localhost:5000/api/results/submit \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "interviewType": "HR",
    "difficulty": "Easy",
    "company": "General",
    "answers": [
      {
        "questionId": "QUESTION_ID",
        "question": "Tell me about yourself",
        "userAnswer": "My complete answer here",
        "expectedAnswer": "Expected answer"
      }
    ],
    "timeSpent": 120
  }'
```

#### Get User Results (Protected)
```bash
curl -X GET "http://localhost:5000/api/results/user-results?limit=10&skip=0" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Get Result by ID
```bash
curl -X GET http://localhost:5000/api/results/RESULT_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Get Leaderboard
```bash
curl -X GET "http://localhost:5000/api/results/leaderboard?limit=20"
```

#### Get Analytics (Protected)
```bash
curl -X GET http://localhost:5000/api/results/analytics \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 👤 USER ENDPOINTS

#### Get User Profile (Protected)
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Get User by ID
```bash
curl -X GET http://localhost:5000/api/users/USER_ID
```

#### Update User Profile (Protected)
```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "bio": "My bio here",
    "profilePicture": "image_url"
  }'
```

#### Change Password (Protected)
```bash
curl -X PUT http://localhost:5000/api/users/change-password \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "oldPassword": "CurrentPassword123",
    "newPassword": "NewPassword123",
    "confirmPassword": "NewPassword123"
  }'
```

---

## Using Postman

### 1. Import Collection
- Create new Collection
- Add requests according to endpoints above
- Set `{{baseUrl}}` variable to `http://localhost:5000/api`

### 2. Store Token
After login, copy token and store in Postman variable:
```javascript
// In Tests tab of login request:
pm.globals.set('token', pm.response.json().token);
```

### 3. Use Token in Requests
In Headers tab:
```
Authorization: Bearer {{token}}
```

---

## Response Format

### Success Response
```json
{
  "message": "Success message",
  "user": {...},
  "token": "jwt_token_here"
}
```

### Error Response
```json
{
  "message": "Error message",
  "errors": ["Field error 1", "Field error 2"]
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 409 | Conflict (duplicate) |
| 500 | Server Error |

---

## Testing Workflow

### 1. Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test@123",
    "confirmPassword": "Test@123"
  }'
```

### 2. Save Token from Response
Copy the `token` from registration or login response

### 3. Get Questions
```bash
curl -X GET "http://localhost:5000/api/questions/random?category=HR&count=2"
```

### 4. Submit Interview
```bash
curl -X POST http://localhost:5000/api/results/submit \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "interviewType": "HR",
    "difficulty": "Easy",
    "company": "General",
    "answers": [
      {
        "questionId": "QUESTION_ID",
        "question": "Sample question",
        "userAnswer": "My answer",
        "expectedAnswer": "Expected answer"
      }
    ],
    "timeSpent": 60
  }'
```

### 5. Check Results
```bash
curl -X GET http://localhost:5000/api/results/user-results \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

---

Happy Testing! 🧪
