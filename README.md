# Educational AI Chatbot

An AI-powered chatbot for academic support in subjects like Mathematics, Science, and Computer Science.

## Features

- Interactive chat interface
- Subject-specific responses
- OpenAI GPT-3.5 integration
- Chat history storage with Firebase (optional)

## Project Structure

```
Chatbot/
├── backend/             # Flask backend
│   ├── app.py           # Main Flask application
│   ├── firebase_utils.py # Firebase integration
│   ├── .env.example     # Environment variables template
│   └── requirements.txt # Python dependencies
└── frontend/            # React frontend
    ├── public/          # Static files
    ├── src/             # React source code
    │   ├── components/  # React components
    │   ├── App.js       # Main React component
    │   └── index.js     # React entry point
    └── package.json     # Node.js dependencies
```

## Setup Instructions

### Prerequisites

- Python 3.7+
- Node.js 14+
- OpenAI API key
- Firebase account (optional for chat history)

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

3. Create a `.env` file based on `.env.example`:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   FIREBASE_DATABASE_URL=your_firebase_database_url_here (optional)
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Running the Application Locally

1. Start the backend server:
   ```
   cd backend
   python app.py
   ```
   The backend will run on http://localhost:5000

2. In a new terminal, start the frontend:
   ```
   cd frontend
   npm start
   ```
   The frontend will run on http://localhost:3000

3. Open your browser and navigate to http://localhost:3000

## Deployment

### Frontend Deployment (Vercel)

1. Install Vercel CLI:
   ```
   npm install -g vercel
   ```

2. Deploy to Vercel:
   ```
   cd frontend
   vercel
   ```

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the build command: `pip install -r requirements.txt`
4. Set the start command: `gunicorn app:app`
5. Add environment variables for OPENAI_API_KEY and FIREBASE_DATABASE_URL

## Firebase Setup (Optional)

1. Create a Firebase project at https://console.firebase.google.com/
2. Set up Realtime Database
3. Generate a service account key and save it securely
4. Update the `.env` file with your Firebase credentials