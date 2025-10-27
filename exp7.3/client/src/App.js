// /client/src/App.js
import React, { useState } from 'react';
import Chat from './Chat';
import './App.css';
import { socket } from './socket'; // Import our single socket instance

function App() {
  const [name, setName] = useState('');
  const [isJoined, setIsJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (name) {
      socket.emit('join_chat', name); // Emit join event
      setIsJoined(true);
    }
  };

  if (!isJoined) {
    return (
      <div className="join-container">
        <form onSubmit={handleJoin} className="join-form">
          <h2>Join Chat</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Join</button>
        </form>
      </div>
    );
  }

  // Pass the name to the Chat component
  return <Chat name={name} />;
}

export default App;