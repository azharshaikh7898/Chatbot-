import React, { useState, useEffect } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import SubjectSelector from './components/SubjectSelector';

function App() {
  const [subject, setSubject] = useState('General');
  const [subjects, setSubjects] = useState(['Mathematics', 'Science', 'Computer Science', 'General']);

  useEffect(() => {
    // Fetch available subjects from the backend
    fetch('http://localhost:5000/api/subjects')
      .then(response => response.json())
      .then(data => {
        if (data.subjects) {
          setSubjects(data.subjects);
        }
      })
      .catch(error => console.error('Error fetching subjects:', error));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Educational AI Chatbot</h1>
        <SubjectSelector 
          subjects={subjects} 
          currentSubject={subject} 
          onSubjectChange={setSubject} 
        />
      </header>
      <main>
        <ChatInterface subject={subject} />
      </main>
      <footer>
        <p>© 2023 Educational AI Chatbot - Academic Support System</p>
      </footer>
    </div>
  );
}

export default App;