# Features & Configurations Guide

Complete reference for all features in Virtual Interview Simulator

## ✨ Core Features

### 1. Authentication System
**What it does:** Secure user registration, login, and session management

**Files:**
- Backend: `server/controllers/authController.js`
- Frontend: `client/src/context/AuthContext.js`
- Routes: `server/routes/authRoutes.js`

**Features:**
- Email & password registration
- Secure password hashing with bcryptjs
- JWT token-based authentication
- Token stored in localStorage
- Auto login on browser refresh
- Logout functionality

**Configuration:**
```javascript
// server/.env
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRY=7d
```

---

### 2. Interview Types & Categories

**Available Categories:**
- **HR Interview**: Focus on soft skills, communication, cultural fit
- **Technical Interview**: Programming concepts, problem-solving
- **Aptitude Interview**: Logical reasoning, math, analytics

**Difficulty Levels:**
- **Easy**: Basic concepts, straightforward questions
- **Medium**: Mixed difficulty, requires good knowledge
- **Hard**: Advanced concepts, complex scenarios

**Company Preferences:**
- General (default)
- Add company-specific questions for targeted prep

---

### 3. Interview Room Features

#### Question Display
- Clear question text
- Category and difficulty badge
- Time indicator per question
- Progress bar showing question count

#### Input Options
**Text Answer:**
- Large textarea for typing answers
- Character count visible
- Auto-save not implemented (enter/tab moves forward)

**Voice Answer:**
- "Record Answer" button
- Web Speech API integration
- Auto-converts speech to text
- "Stop Recording" button
- Real-time transcription

#### Timer
- 2-minute countdown per question (configurable)
- Visual warning when time < 30 seconds (turns red)
- Auto-advances to next question when time runs out
- Displays minutes:seconds format

#### Navigation
- Previous button (disabled on first question)
- Next button (enabled except on last question)
- Submit button (only on last question)
- Progress bar showing completion

---

### 4. AI-Powered Feedback System

**Powered by:** OpenAI GPT-3.5-turbo

**Analysis Provided:**
1. **Answer Score (0-100)**
   - Relevance to question
   - Completeness of answer
   - Technical accuracy

2. **Grammar Feedback**
   - Grammar score (0-100)
   - Specific suggestions

3. **Communication Assessment**
   - Clarity rating
   - Structure evaluation
   - Tone analysis

4. **Overall Feedback**
   - Strengths identification
   - Areas for improvement
   - Actionable tips

**Configuration:**
```javascript
// server/.env
OPENAI_API_KEY=sk-your-actual-key-here
```

**Example Response:**
```json
{
  "score": 85,
  "feedback": "Excellent answer with clear structure and examples...",
  "grammarFeedback": {
    "score": 90,
    "suggestions": "Consider using 'which' vs 'that' more carefully"
  }
}
```

---

### 5. Performance Analytics

**Dashboard Analytics Show:**
- Total interviews attempted
- Average score across all interviews
- Best score achieved
- Category-wise breakdown
- Performance trend over time

**Chart Types:**
- Bar chart showing performance by category
- Historical score progression (can be added)
- Accuracy metrics per difficulty level

**Data Visualization:**
- Chart.js library
- Responsive design
- Color-coded categories
- Legend and tooltips

**Access:** `/dashboard` (protected route)

---

### 6. Leaderboard System

**Ranking Criteria:**
- Primary: Total score accumulated
- Secondary: Number of interviews taken
- Tertiary: Average score

**Display Features:**
- Top 50 global performers
- User rank with medal icon
- Name and statistics
- Interview count
- Average score

**Real-time Updates:**
- Data refreshed on page visit
- No real-time sync (refresh to see updates)

**Access:** `/leaderboard` (public)

---

### 7. Dark Mode Support

**Implementation:**
- Toggle button in navbar
- Preference saved in localStorage
- Applied globally via CSS classes

**Files:**
- Theme context: `client/src/context/ThemeContext.js`
- CSS classes: `client/src/index.css`

**CSS Classes:**
```css
.dark-mode { /* Applied to root element */ }
.dark-mode .card { /* Card styling in dark mode */ }
.dark-mode input { /* Input styling in dark mode */ }
```

**Customization:**
```javascript
// To add dark mode colors
// Edit client/tailwind.config.js
theme: {
  extend: {
    darkMode: 'class'
  }
}
```

---

### 8. Voice Recognition

**Technology:** Web Speech API (browser-native)

**Supported Browsers:**
- ✅ Chrome 25+
- ✅ Edge 79+
- ✅ Safari 14.1+
- ✅ Firefox (limited)
- ❌ Internet Explorer

**Implementation:**
```javascript
// In InterviewCard.js
const SpeechRecognition = window.SpeechRecognition || 
                         window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.start();
```

**Requirements:**
- HTTPS connection (in production)
- Microphone permission granted
- No other recording in progress

**Configuration Options:**
```javascript
recognition.language = 'en-US'; // Language code
recognition.continuous = false; // Single phrase
recognition.interimResults = true; // Show temporary results
```

---

### 9. User Profile Management

**Profile Information:**
- Name
- Email
- Bio/description
- Profile picture (URL)
- Creation date
- Total interviews
- Average score

**Available Actions:**
- View profile
- Update profile details
- Change password
- View statistics

**Files:**
- Controller: `server/controllers/userController.js`
- Routes: `server/routes/userRoutes.js`

---

### 10. Result & Feedback Display

**Result Components:**
1. **Score Overview**
   - Overall score (0-100)
   - Accuracy percentage
   - Grammar score
   - Communication score

2. **Question-wise Feedback**
   - Original question
   - Your answer
   - Question score
   - Detailed feedback

3. **Navigation**
   - "Retake Interview" button
   - Back to dashboard link

**Result Persistence:**
- Stored in MongoDB
- Accessible from dashboard
- Viewable anytime

---

## 🔧 Configuration Guide

### Backend Configuration

#### Environment Variables (.env)
```bash
# Database
MONGODB_URI=mongodb://localhost:27017/virtual-interview-simulator

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRY=7d

# OpenAI
OPENAI_API_KEY=sk-your-api-key-here

# Server
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

#### Database Connection
```javascript
// server/config/db.js
const connectDB = async () => {
  // Connects using MONGODB_URI from .env
};
```

#### OpenAI Configuration
```javascript
// server/config/openai.js
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
```

### Frontend Configuration

#### API Base URL
```javascript
// client/src/services/api.js
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  // ...
});
```

#### Tailwind CSS
```javascript
// client/tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#667eea',
        secondary: '#764ba2',
      },
    },
  },
};
```

---

## 🚀 Advanced Customizations

### Modify Interview Duration
```javascript
// In Practice.js - change count parameter
const res = await questionAPI.getRandomQuestions({
  category,
  difficulty,
  count: 10, // Change to your preferred number
});
```

### Adjust Timer Duration
```javascript
// In InterviewRoom.js
const [timeLeft, setTimeLeft] = useState(180); // 3 minutes instead of 2
```

### Change Color Scheme
```css
/* In index.css - update gradient */
body {
  background: linear-gradient(135deg, #your_color_1 0%, #your_color_2 100%);
}

/* Update button colors */
.btn-primary {
  background: linear-gradient(135deg, #new_color_1, #new_color_2);
}
```

### Customize OpenAI Prompts
```javascript
// In resultController.js - getAIFeedback function
const prompt = `
You are an expert interview evaluator. Evaluate:
Question: ${question}
Answer: ${userAnswer}
...
`;
```

---

## 📊 Database Customization

### Add Custom Fields to User
1. Edit `server/models/User.js`
2. Add field to schema
3. Update controller if needed
4. Update API response

Example:
```javascript
// Add to User schema
phoneNumber: {
  type: String,
  default: null,
},
companyTargets: [String], // Array of target companies
```

### Add Custom Fields to Questions
1. Edit `server/models/Question.js`
2. Add field to schema
3. Send in API response

Example:
```javascript
// Add to Question schema
tags: [String], // Array of tags
difficulty_description: String, // Why this difficulty
realWorldExample: String, // Practical example
```

---

## 🔐 Security Features

### Password Security
```javascript
// In User.js model
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
```

### JWT Verification
```javascript
// In auth.js middleware
const token = req.headers.authorization?.split(' ')[1];
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### CORS Protection
```javascript
// In server.js
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true,
}));
```

---

## 🎯 Performance Tips

### Frontend Optimization
1. Use React.memo for expensive components
2. Implement code splitting with React.lazy
3. Optimize bundle size by removing unused dependencies
4. Cache API responses in context

### Backend Optimization
1. Add database indexing
2. Implement caching (Redis)
3. Use pagination for large datasets
4. Optimize OpenAI API calls

### Database Optimization
1. Add indexes to frequently queried fields
```javascript
userSchema.index({ email: 1 });
questionSchema.index({ category: 1, difficulty: 1 });
```

---

## 🐛 Debugging Tips

### Backend Debugging
```bash
# Enable verbose logging
DEBUG=* npm run dev

# Check MongoDB connection
mongosh mongodb://localhost:27017
```

### Frontend Debugging
```javascript
// Add console logs
console.log('State:', state);
console.log('API Response:', response);

// Use React DevTools browser extension
// Use Network tab to check API calls
```

### API Testing
```bash
# Test endpoints with curl or Postman
curl -X GET http://localhost:5000/api/health

# Monitor API logs
npm run server -- --logLevel=debug
```

---

## 📈 Future Enhancement Ideas

1. **Real-time Collaboration**
   - Mock interviews with real people
   - Live interview feedback
   - WebSocket integration

2. **Advanced Analytics**
   - Performance comparison
   - Improvement trends
   - Weak area identification

3. **Content Features**
   - Interview tips and resources
   - Video tutorials
   - Success stories

4. **Gamification**
   - Badges and achievements
   - Streak system
   - Reward points

5. **Social Features**
   - User profiles
   - Discussion forums
   - Answer sharing

6. **Integration**
   - Resume analyzer
   - Job board integration
   - LinkedIn sync

---

## ❓ FAQ

**Q: Can I change the number of questions per interview?**
A: Yes, in Practice.js, change the `count` parameter in the API call.

**Q: How do I add company-specific questions?**
A: Use the API to add questions with the company field set to the company name.

**Q: Can I use my own database?**
A: Yes, update MONGODB_URI in .env with your database connection string.

**Q: How is the score calculated?**
A: OpenAI evaluates each answer 0-100, then averages them for the overall score.

**Q: Is voice recognition required?**
A: No, users can type answers instead of using voice.

---

This guide covers all major features and configurations. Start with QUICKSTART.md for setup! 🎓
