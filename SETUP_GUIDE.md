# Virtual Interview Simulator - Setup Guide

## Quick Start (5 minutes)

### Step 1: Clone the Repository
```bash
cd virtual-interview-simulator
```

### Step 2: Install Dependencies
```bash
# Install both client and server dependencies
npm run install-all
```

### Step 3: Configure Environment

#### Server Configuration
1. Go to `server` folder
2. Copy `.env.example` to `.env`
3. Edit `.env` and add:
   - MongoDB URI (local or Atlas)
   - JWT Secret (any random string)
   - OpenAI API Key
   - Port (default: 5000)

```bash
cd server
cp .env.example .env
# Edit .env with your credentials
```

#### Frontend Proxy
The frontend is already configured to proxy API calls to `http://localhost:5000`

### Step 4: Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (update MONGODB_URI in .env)
```

### Step 5: Run the Application
```bash
npm start
```

This will start both:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

## Testing the Application

### Create Test User
1. Go to `http://localhost:3000`
2. Click "Register"
3. Create account with:
   - Name: Test User
   - Email: test@example.com
   - Password: Test@123

### Add Sample Questions (Optional)
```bash
# Connect to MongoDB and insert sample data
```

Sample Question:
```json
{
  "category": "HR",
  "difficulty": "Easy",
  "company": "General",
  "question": "Tell me about yourself",
  "expectedAnswer": "Provide a brief summary of your professional background...",
  "hints": ["Start with your name", "Mention your experience", "Keep it concise"],
  "timeLimit": 120
}
```

### Start an Interview
1. Login with your credentials
2. Click "Practice Interview"
3. Select interview type, difficulty, company
4. Click "Start Interview"
5. Answer questions via text or voice
6. Submit to get AI feedback

## Key Files to Modify

### Backend
- `server/.env` - Environment variables
- `server/config/db.js` - Database connection
- `server/models/` - Database schemas
- `server/controllers/` - Business logic
- `server/routes/` - API endpoints

### Frontend
- `client/.env` - Frontend env variables (if needed)
- `client/src/services/api.js` - API calls
- `client/tailwind.config.js` - Styling config
- `client/src/pages/` - Page components

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Check if MongoDB is running
- Verify connection string in .env
- Check firewall settings

### API Not Available
- Ensure backend is running on port 5000
- Check CORS configuration
- Verify API key permissions

## Development

### Adding New Props/Features

#### Add to Database Schema
1. Modify model in `server/models/`
2. Update controller logic
3. Update API route if needed

#### Add to Frontend
1. Update API call in `client/src/services/api.js`
2. Update component/page
3. Add UI elements in React component

### Running Tests (When Added)
```bash
# Backend tests
cd server && npm test

# Frontend tests
cd client && npm test
```

## Production Deployment

### Setup Checklist
- [ ] Update .env variables for production
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas
- [ ] Add production OpenAI API key
- [ ] Update CORS_ORIGIN to production domain
- [ ] Build React app: `npm run build`
- [ ] Deploy backend (Heroku/Railway/Render)
- [ ] Deploy frontend (Vercel/Netlify)

## Resources

- [React Documentation](https://react.dev)
- [Node.js Documentation](https://nodejs.org)
- [MongoDB Documentation](https://docs.mongodb.com)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

## Support

For issues or questions, check:
1. README.md for detailed documentation
2. GitHub Issues (if using GitHub)
3. Documentation in code comments

Happy coding! 🚀
