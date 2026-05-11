# Interview Questions Database - Sample Data

Use this script to populate your database with sample interview questions.

## Adding Sample Questions

### Using MongoDB

```javascript
db.questions.insertMany([
  {
    category: "HR",
    difficulty: "Easy",
    company: "General",
    question: "Tell me about yourself",
    expectedAnswer: "Provide a brief 2-3 minute summary of your professional journey, key achievements, and why you're interested in the role",
    hints: ["Start with your name and current role", "Mention your key skills", "End with why you're interested in this opportunity"],
    timeLimit: 120
  },
  {
    category: "HR",
    difficulty: "Easy",
    company: "General",
    question: "What are your strengths?",
    expectedAnswer: "Mention 3-4 relevant strengths supported by examples and how they apply to the job",
    hints: ["Pick strengths relevant to the job", "Provide specific examples", "Explain how they benefit the company"],
    timeLimit: 120
  },
  {
    category: "HR",
    difficulty: "Medium",
    company: "General",
    question: "Tell me about a time you faced a challenge at work",
    expectedAnswer: "Use STAR method (Situation, Task, Action, Result) to describe a real example",
    hints: ["Be specific with details", "Highlight your problem-solving approach", "Show the positive outcome"],
    timeLimit: 180
  },
  {
    category: "Technical",
    difficulty: "Easy",
    company: "General",
    question: "What is the difference between let, const, and var in JavaScript?",
    expectedAnswer: "Explain scope (block vs function), hoisting, and reassignability of each",
    hints: ["Discuss scope differences", "Explain hoisting behavior", "Mention reassignability"],
    timeLimit: 120
  },
  {
    category: "Technical",
    difficulty: "Medium",
    company: "General",
    question: "Explain how async/await works in JavaScript",
    expectedAnswer: "Describe how async/await simplifies promise handling and makes code more readable",
    hints: ["Explain async functions", "Describe await keyword", "Mention error handling"],
    timeLimit: 150
  },
  {
    category: "Aptitude",
    difficulty: "Easy",
    company: "General",
    question: "If you buy something for $50 and sell it for $60, what is your profit percentage?",
    expectedAnswer: "Profit = 60-50 = $10. Profit % = (10/50) × 100 = 20%",
    hints: ["Calculate profit first", "Divide by cost price", "Multiply by 100"],
    timeLimit: 60
  },
  {
    category: "Aptitude",
    difficulty: "Medium",
    company: "General",
    question: "A can do a job in 10 days, B can do it in 15 days. How long will they take working together?",
    expectedAnswer: "A's rate = 1/10, B's rate = 1/15. Combined = 1/10 + 1/15 = 5/30 = 1/6. So 6 days",
    hints: ["Find individual rates", "Add the rates together", "Find reciprocal"],
    timeLimit: 120
  }
]);
```

### Using REST API

```bash
# Register and Login first to get token

# Example: Add a question
curl -X POST http://localhost:5000/api/questions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "category": "HR",
    "difficulty": "Easy",
    "company": "General",
    "question": "Your question here",
    "expectedAnswer": "Expected answer",
    "hints": ["Hint 1", "Hint 2"],
    "timeLimit": 120
  }'
```

## Recommended Questions to Add

### HR Interviews
1. Tell me about yourself
2. What are your strengths?
3. What are your weaknesses?
4. Why do you want to work here?
5. Tell me about a challenge you overcame
6. How do you handle stress?
7. Where do you see yourself in 5 years?
8. What's your leadership style?

### Technical Interviews (CS Concepts)
1. What is OOP?
2. Explain data structures
3. What is a linked list?
4. Difference between array and linked list
5. Explain sorting algorithms
6. What is a hash table?
7. Explain recursion
8. What is dynamic programming?

### JavaScript/Web
1. Hoisting in JavaScript
2. Closures
3. Promise vs Callback
4. Async/Await
5. Event delegation
6. DOM manipulation
7. Local storage vs session storage
8. How does the event loop work?

### Aptitude
1. Percentage problems
2. Rate and work problems
3. Time and distance problems
4. Profit and loss
5. Simple interest
6. Logical reasoning
7. Permutation and combination
8. Probability problems

## Notes

- Add 5-10 questions per difficulty level in each category
- Include company-specific questions if available
- Update hints based on common mistakes
- Adjust timeLimit based on question complexity
- Regularly add trending interview questions
