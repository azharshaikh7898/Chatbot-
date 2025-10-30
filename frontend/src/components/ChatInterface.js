import React, { useState } from 'react';
import './ChatInterface.css';

const ChatInterface = ({ subject }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // Add user message to chat
    const userMessage = { text: input, sender: 'user' };
    setMessages([...messages, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Call the backend API
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input,
          subject: subject,
        }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Add bot response to chat
      setMessages(prevMessages => [...prevMessages, { 
        text: data.response || 'Sorry, I could not generate a response.', 
        sender: 'bot' 
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Fallback to simulated response if backend is not available
      let botResponse = '';
      if (subject === 'Mathematics') {
        botResponse = `Here's a mathematical explanation for "${input}". [Simulated response for Mathematics]`;
      } else if (subject === 'Science') {
        botResponse = `Scientific answer for "${input}". [Simulated response for Science]`;
      } else if (subject === 'Computer Science') {
        botResponse = `Programming explanation for "${input}". [Simulated response for Computer Science]`;
      } else {
        botResponse = `I'm an educational assistant. Here's what I know about "${input}". [Simulated general response]`;
      }
      
      setMessages(prevMessages => [...prevMessages, { 
        text: botResponse + ' (Backend connection failed, using simulated response)', 
        sender: 'bot' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <h2>Welcome to the Educational AI Chatbot!</h2>
            <p>Ask me anything about {subject}.</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={index} className={`message ${message.sender}`}>
              <div className="message-content">{message.text}</div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="message bot">
            <div className="message-content loading">
              <div className="dot-typing"></div>
            </div>
          </div>
        )}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={`Ask a question about ${subject}...`}
          disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;