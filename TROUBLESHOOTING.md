# Troubleshooting & FAQ Guide

Complete solutions for common issues and answers to frequently asked questions.

## 🔴 Common Errors & Solutions

### Backend Errors

#### "Error: connect ECONNREFUSED 127.0.0.1:27017"
**Problem:** MongoDB is not running

**Solutions:**
```bash
# Option 1: Start local MongoDB (Windows)
mongod

# Option 2: Use MongoDB Atlas
# Update .env: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# Option 3: Check if MongoDB process is running
tasklist | findstr mongod
```

---

#### "Error: jwt malformed"
**Problem:** Token is invalid or corrupted

**Solutions:**
1. Clear localStorage: 
   ```javascript
   localStorage.clear();
   ```
2. Re-login to get new token
3. Check JWT_SECRET in .env matches

---

#### "OpenAI API Error: 401 Unauthorized"
**Problem:** Invalid or missing OpenAI API key

**Solutions:**
1. Verify API key in .env
2. Check key hasn't expired
3. Ensure key has proper permissions
4. Regenerate key at platform.openai.com

---

#### "CORS error: Access blocked"
**Problem:** Frontend and backend CORS mismatch

**Solutions:**
```javascript
// In server.js - Update CORS_ORIGIN
app.use(cors({
  origin: 'http://localhost:3000', // Match your frontend URL
  credentials: true,
}));
```

---

#### "Port 5000 already in use"
**Problem:** Another process is using port 5000

**Solutions:**
```bash
# Windows - Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>

# Or use different port
PORT=5001 npm run server
```

---

#### "Cannot find module 'express'"
**Problem:** Dependencies not installed

**Solutions:**
```bash
cd server
npm install
cd ..
```

---

### Frontend Errors

#### "Error: Cannot read property 'user' of undefined"
**Problem:** User not authenticated

**Solutions:**
1. Login first
2. Check AuthContext setup
3. Clear cache: Ctrl+Shift+Delete
4. Check token in localStorage

---

#### "Port 3000 already in use"
**Problem:** Another React app running

**Solutions:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Use different port
PORT=3001 npm start
```

---

#### "API calls returning 404"
**Problem:** Backend not running or routes incorrect

**Solutions:**
1. Start backend: `npm run server`
2. Check API URL in `client/src/services/api.js`
3. Verify endpoint exists in routes
4. Check server console for logs

---

#### "Voice Not Recording"
**Problem:** Microphone permission or browser incompatibility

**Solutions:**
```javascript
// Check browser support
if (!('webkitSpeechRecognition' in window) && 
    !('SpeechRecognition' in window)) {
  console.log('Speech Recognition not supported');
}

// Grant microphone permission in browser settings
// Try different browser (Chrome recommended)
// Use HTTPS in production
```

---

#### "Chart not displaying"
**Problem:** Chart.js not properly configured

**Solutions:**
1. Ensure `chart.js` installed:
   ```bash
   npm install chart.js react-chartjs-2
   ```
2. Check data format matches Chart.js requirements
3. Verify component receives correct props
4. Check browser console for errors

---

### Database Errors

#### "Duplicate key error"
**Problem:** Trying to insert duplicate email

**Solutions:**
```bash
# Check for duplicates
db.users.find({ email: "duplicate@email.com" })

# Remove duplicate
db.users.deleteOne({ email: "duplicate@email.com" })

# Or use email validation in form
```

---

#### "Collection doesn't exist"
**Problem:** Database or collection not created

**Solutions:**
```bash
# MongoDB creates collections automatically on first insert
# But you can manually create:
db.createCollection("users")
db.createCollection("questions")
db.createCollection("results")
```

---

## ❓ Frequently Asked Questions

### Setup & Installation

**Q: What version of Node.js do I need?**
A: Node.js v14 or higher. Check: `node --version`

**Q: Can I use MongoDB Atlas instead of local MongoDB?**
A: Yes! Update MONGODB_URI in .env:
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/database
```

**Q: How do I get an OpenAI API key?**
A: 
1. Go to https://platform.openai.com/account/api-keys
2. Create new secret key
3. Copy to .env as OPENAI_API_KEY
4. Note: Requires paid account with credits

**Q: Can I change the JWT secret?**
A: Yes, but users will be logged out. Change in .env and clear localStorage.

---

### Features & Functionality

**Q: How many questions per interview?**
A: Default is 5 (configurable in Practice.js line with `count: 5`)

**Q: Can I change the timer duration?**
A: Yes, in InterviewRoom.js change `useState(120)` to desired seconds

**Q: Can I add custom companies?**
A: Yes, questions have a `company` field. Just add questions with the company name.

**Q: How does the AI grading work?**
A: Uses OpenAI's GPT-3.5-turbo to evaluate answers on relevance, grammar, and clarity.

**Q: Is voice recording mandatory?**
A: No, users can type answers instead. Voice is optional.

**Q: Can I export results?**
A: Currently not built-in, but results are stored in database. You can:
1. Create CSV export route
2. Use MongoDB export tools
3. Screenshot results page

---

### Performance & Optimization

**Q: Why is the first API call slow?**
A: Cold start for OpenAI. Subsequent calls faster.

**Q: How do I improve loading speed?**
A: 
1. Use MongoDB indexes
2. Implement pagination
3. Cache API responses
4. Compress images
5. Use lazy loading

**Q: Can I cache OpenAI responses?**
A: Yes, but answers change per question, so limited benefit.

---

### Security

**Q: Are passwords encrypted?**
A: Yes, bcryptjs with 10 salt rounds (bcrypt.genSalt(10))

**Q: Is token secure?**
A: JWT stored in localStorage. For production, use httpOnly cookies.

**Q: How long are tokens valid?**
A: 7 days (configurable in .env)

**Q: How do I prevent unauthorized API access?**
A: All protected routes check authentication middleware.

---

### Customization

**Q: Can I change the color scheme?**
A: Yes, in tailwind.config.js and index.css

**Q: Can I add more interview categories?**
A: Yes, update Question model and frontend filters

**Q: Can I implement video recording?**
A: Yes, use WebRTC library. Add to InterviewCard.js

**Q: Can I add email notifications?**
A: Yes, integrate Nodemailer in backend

---

### Deployment

**Q: Where should I deploy the backend?**
A: Heroku, Railway, Render, AWS, Google Cloud, or Azure

**Q: Where should I deploy the frontend?**
A: Vercel, Netlify, GitHub Pages, or any static host

**Q: What's the cost?**
A: Depends on provider. OpenAI API has pay-per-use pricing.

**Q: How do I deploy to Heroku?**
A: 
```bash
# Install Heroku CLI
# heroku login
# heroku create app-name
# git push heroku main
```

---

### Data & Privacy

**Q: How long is data stored?**
A: Indefinitely unless manually deleted

**Q: Can users delete their account?**
A: Not currently built-in. Add endpoint in userController.js

**Q: Is data encrypted in transit?**
A: Use HTTPS in production for encryption

**Q: Can I backup the database?**
A: Yes, MongoDB has built-in backup tools

---

## 🔧 Advanced Troubleshooting

### Debugging Mode

**Backend Debugging:**
```bash
# Enable debug logging
DEBUG=* npm run dev

# Or with nodemon
NODE_OPTIONS=--inspect npm run dev
```

**Frontend Debugging:**
```javascript
// Add to .env.local
REACT_APP_DEBUG=true

// In code
if (process.env.REACT_APP_DEBUG) {
  console.log('Debug info', data);
}
```

---

### Performance Profiling

**Frontend:**
- Open Chrome DevTools → Performance tab
- Record interaction
- Analyze flame charts

**Backend:**
- Use `console.time()` and `console.timeEnd()`
- Monitor with: `node --prof app.js`
- Analyze with: `node --prof-process`

---

### Database Profiling

```bash
# MongoDB profiling
db.setProfilingLevel(1)
db.system.profile.find().pretty()
```

---

## 📞 Getting Help

### Check These Resources

1. **Project Documentation:**
   - README.md - General info
   - QUICKSTART.md - Setup guide
   - FEATURES_GUIDE.md - Feature details
   - API_TESTING.md - API reference

2. **Official Documentation:**
   - React: https://react.dev
   - Node.js: https://nodejs.org
   - MongoDB: https://docs.mongodb.com
   - OpenAI: https://platform.openai.com/docs
   - Tailwind: https://tailwindcss.com

3. **Community Help:**
   - Stack Overflow
   - GitHub Issues
   - Reddit (r/learnprogramming)
   - Discord communities

---

## 🐛 How to Report Issues

When reporting an issue, include:

1. **Error Message:** Full error text
2. **Steps to Reproduce:** Exact steps
3. **Expected Behavior:** What should happen
4. **Actual Behavior:** What actually happens
5. **Environment:** OS, Node version, browser
6. **Logs:** Screenshots or error logs

Example:
```
Title: Voice recording not working on Firefox
Steps:
1. Open interview room
2. Click "Record Answer"
3. Grant microphone permission
4. Speak answer

Expected: Text appears in answer field
Actual: Recording starts but no text appears

Environment: Windows 10, Node 16, Firefox 100
```

---

## ✅ Verification Checklist

Use this to verify your setup works:

- [ ] Backend starts without errors
- [ ] Frontend loads at localhost:3000
- [ ] Can create account/register
- [ ] Can login with new account
- [ ] Can navigate to dashboard
- [ ] Can start practice interview
- [ ] Can answer question with text
- [ ] Can record answer with voice
- [ ] Can submit interview
- [ ] See results with feedback
- [ ] See leaderboard rankings
- [ ] Dark mode toggle works
- [ ] Mobile layout responsive
- [ ] API endpoints return data

If all checks ✅ - Your setup is working!

---

## 🎯 Quick Reference Commands

```bash
# Install all dependencies
npm run install-all

# Start everything (frontend + backend)
npm start

# Start just backend
npm run server

# Start just frontend
npm run client

# Build for production
npm run build

# Check MongoDB
mongosh mongodb://localhost:27017

# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 📈 Performance Tips

1. **Increase MongoDB performance:**
   ```javascript
   db.users.createIndex({ email: 1 })
   db.questions.createIndex({ category: 1 })
   ```

2. **Optimize React rendering:**
   - Use React.memo for expensive components
   - Implement code splitting
   - Lazy load routes

3. **Reduce API calls:**
   - Cache responses
   - Batch requests
   - Use pagination

4. **Optimize database queries:**
   - Add indexes
   - Limit fields returned
   - Use aggregation

---

Still stuck? Check the specific guide file or GitHub documentation! 

**Remember:** Start with QUICKSTART.md if you haven't already! 🚀
