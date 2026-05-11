# Quick Start Guide - Virtual Interview Simulator

Get started in a few minutes.

## 1. Prerequisites

- Node.js installed: `node --version`
- MongoDB running locally or an Atlas connection string
- OpenAI API key available

## 2. Go to the project

```bash
cd virtual-interview-simulator
```

## 3. Install dependencies

```bash
npm run install-all
```

## 4. Configure the backend

Create `server/.env` from `server/.env.example` and set:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/virtual-interview-simulator
JWT_SECRET=your-random-secret
OPENAI_API_KEY=your-openai-api-key
PORT=5000
```

On Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

On macOS or Linux:

```bash
cp server/.env.example server/.env
```

## 5. Start the application

If you are using PowerShell on Windows, use:

```powershell
npm.cmd start
```

In other shells, use:

```bash
npm start
```

## 6. Open the app

- Frontend: `http://localhost:3000`
- Backend health check: `http://localhost:5000/api/health`

## 7. First use

1. Register an account
2. Log in
3. Start a practice interview
4. Choose a category and difficulty
5. Answer the questions and review the feedback

## Common issues

### Cannot connect to server

- Make sure MongoDB is running
- Make sure `server/.env` exists
- Verify `MONGODB_URI` and `PORT=5000`

### Frontend starts but backend does not

- Run `npm run server`
- Check whether port `5000` is already in use
- Confirm MongoDB is reachable from `MONGODB_URI`

### OpenAI error

- Verify `OPENAI_API_KEY`
- Check that your OpenAI account has available credits or quota

## Need more help?

See `SETUP_GUIDE.md`, `TROUBLESHOOTING.md`, or `README.md`.
