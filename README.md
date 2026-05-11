# Virtual Interview Simulator

An AI-powered platform for practicing interviews online with instant feedback. Prepare for HR, Technical, and Aptitude interviews with realistic simulations.

## 🚀 Features

- **Multiple Interview Types**: HR, Technical, and Aptitude interviews
- **AI-Powered Feedback**: Real-time analysis using OpenAI API
- **Voice & Text Input**: Answer questions via voice or typing
- **Performance Analytics**: Track your progress with detailed charts
- **Leaderboard**: Compete globally with other learners
- **Dark Mode**: Eye-friendly night mode
- **Responsive Design**: Works seamlessly on all devices
- **Company-Specific Questions**: Practice with company-wise interview patterns
- **Difficulty Levels**: Easy, Medium, Hard questions
- **Real-time Feedback**: Grammar, communication, and completeness scores

## 📋 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Tailwind CSS
- Chart.js & react-chartjs-2
- Web Speech API

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- OpenAI API

## 📁 Project Structure

```
virtual-interview-simulator/
├── client/                    # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── InterviewCard.js
│   │   │   ├── Timer.js
│   │   │   ├── ResultCard.js
│   │   │   ├── AnalyticsChart.js
│   │   │   └── LeaderboardTable.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Practice.js
│   │   │   ├── InterviewRoom.js
│   │   │   ├── Result.js
│   │   │   └── Leaderboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── index.css
│   │   ├── index.js
│   │   └── App.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                    # Node.js Backend
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── questionRoutes.js
│   │   ├── resultRoutes.js
│   │   └── userRoutes.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Question.js
│   │   └── Result.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── questionController.js
│   │   ├── resultController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── config/
│   │   ├── db.js
│   │   └── openai.js
│   ├── package.json
│   ├── .env.example
│   └── server.js
│
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- OpenAI API Key
- npm or yarn

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```
   MONGODB_URI=mongodb://localhost:27017/virtual-interview-simulator
   JWT_SECRET=your_secret_jwt_key
   OPENAI_API_KEY=your_openai_api_key
   PORT=5000
   CORS_ORIGIN=http://localhost:3000
   NODE_ENV=development
   ```

5. **Start MongoDB**
   ```bash
   mongod
   ```

6. **Start the server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   Application will open on `http://localhost:3000`

## 📖 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/current-user` - Get current user (protected)

### Question Endpoints

- `GET /api/questions` - Get questions with filters
- `GET /api/questions/random` - Get random questions
- `GET /api/questions/categories` - Get all categories
- `GET /api/questions/companies` - Get all companies
- `GET /api/questions/:id` - Get question by ID

### Result Endpoints

- `POST /api/results/submit` - Submit interview (protected)
- `GET /api/results/user-results` - Get user's results (protected)
- `GET /api/results/:id` - Get result details
- `GET /api/results/leaderboard` - Get leaderboard
- `GET /api/results/analytics` - Get user analytics (protected)

### User Endpoints

- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update profile (protected)
- `PUT /api/users/change-password` - Change password (protected)
- `GET /api/users/:id` - Get user by ID

## 🎯 Key Pages

### Home Page
Landing page showcasing features and benefits

### Authentication
- Login with email and password
- Register with name, email, and password
- JWT token-based session management

### Dashboard
- Total interviews, average score, best score
- Performance analytics by category
- Recent interview history
- Quick start buttons

### Practice Page
- Select interview type (HR, Technical, Aptitude)
- Choose difficulty level (Easy, Medium, Hard)
- Select company (optional)
- Start interview simulation

### Interview Room
- Countdown timer (2 minutes per question)
- Question display with hints
- Text input for answers
- Voice recording capability
- Next/Previous navigation
- Final submission

### Results Page
- Overall score and accuracy
- Grammar, communication, and completeness scores
- AI-generated feedback for each question
- Detailed performance metrics

### Leaderboard
- Global ranking system
- Top 50 performers
- Rank, name, total interviews, average score

## 🤖 AI Features

All interviews are evaluated using OpenAI's GPT-3.5 model:

- **Answer Analysis**: Evaluates relevance and completeness
- **Grammar Checking**: Identifies grammatical errors
- **Communication Score**: Assesses clarity and structure
- **Personalized Feedback**: Provides actionable improvement tips
- **Score Generation**: Calculates 0-100 score per answer

## 🎨 Design Features

- **Modern Gradient UI**: Purple and blue gradients
- **Smooth Animations**: Fade-in and slide effects
- **Responsive Cards**: Grid-based layout
- **Dark Mode Support**: Eye-friendly dark theme
- **Professional Typography**: Clean, readable fonts
- **Interactive Charts**: Real-time analytics visualization

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- CORS configuration
- Input validation
- Error handling middleware

## 📊 Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  totalScore: Number,
  totalInterviews: Number,
  averageScore: Number,
  streak: Number,
  profilePicture: String,
  bio: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Questions Collection
```javascript
{
  category: String (HR/Technical/Aptitude),
  difficulty: String (Easy/Medium/Hard),
  company: String,
  question: String,
  expectedAnswer: String,
  hints: [String],
  timeLimit: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Results Collection
```javascript
{
  userId: ObjectId,
  interviewType: String,
  difficulty: String,
  company: String,
  score: Number,
  totalQuestions: Number,
  answeredQuestions: Number,
  accuracy: Number,
  timeSpent: Number,
  feedback: String,
  grammarScore: Number,
  communicationScore: Number,
  completenessScore: Number,
  answers: [
    {
      questionId: ObjectId,
      question: String,
      userAnswer: String,
      feedback: String,
      score: Number
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Ensure `PORT` environment variable is set
2. Update `CORS_ORIGIN` for production domain
3. Use MongoDB Atlas for database
4. Deploy using git or CLI

### Frontend Deployment (Vercel/Netlify)

1. Build the React app:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder
3. Set API base URL to production backend
4. Configure environment variables

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or connection string is correct
- Check firewall settings for remote connections

### OpenAI API Errors
- Verify API key is valid and has credits
- Check rate limits
- Ensure request format matches API documentation

### CORS Errors
- Update `CORS_ORIGIN` in .env to match frontend URL
- Check browser console for specific errors

### Voice Recognition Not Working
- Use HTTPS in production
- Check browser microphone permissions
- Test with supported browsers (Chrome, Firefox, Safari)

## 📝 Future Enhancements

- Video recording of interviews
- Mock interview with real people
- Interview scheduling system
- Mobile app development
- Interview note-taking feature
- Peer review system
- Advanced analytics dashboard
- Resume analyzer
- Job recommendations
- Interview tips and resources

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📧 Support

For support and queries, contact us or open an issue on GitHub.

## 🙏 Acknowledgments

- OpenAI for powerful AI capabilities
- MongoDB for reliable database
- React and Node.js communities

---

**Happy Interviewing! 🎯**
Built with ❤️ to help you ace your interviews.
