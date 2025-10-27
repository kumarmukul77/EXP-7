// /client/src/Chat.js
import React, { useState, useEffect, useRef } from 'react';
import { socket } from './socket'; // Import our single socket instance

function Chat({ name }) {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);

  const chatWindowRef = useRef(null); // For auto-scrolling
  const typingTimeoutRef = useRef(null); // For typing indicator

  useEffect(() => {
    // --- Listen for chat messages ---
    socket.on('receive_message', (data) => {
      setChat((prevChat) => [...prevChat, { type: 'message', ...data }]);
    });

    // --- Listen for system messages ---
    socket.on('user_joined', (userName) => {
      setChat((prevChat) => [
        ...prevChat,
        { type: 'notification', message: `${userName} joined the chat.` },
      ]);
    });

    socket.on('user_left', (userName) => {
      setChat((prevChat) => [
        ...prevChat,
        { type: 'notification', message: `${userName} left the chat.` },
      ]);
    });

    // --- Listen for user list updates ---
    socket.on('update_user_list', (users) => {
      setOnlineUsers(users);
    });

    // --- Listen for typing events ---
    socket.on('user_typing', (userName) => {
      // Add user to typing list if not already there
      setTypingUsers((prev) =>
        prev.includes(userName) ? prev : [...prev, userName]
      );
    });

    socket.on('user_stopped_typing', (userName) => {
      // Remove user from typing list
      setTypingUsers((prev) => prev.filter((user) => user !== userName));
    });

    // Clean up listeners on component unmount
    return () => {
      socket.off('receive_message');
      socket.off('user_joined');
      socket.off('user_left');
      socket.off('update_user_list');
      socket.off('user_typing');
      socket.off('user_stopped_typing');
    };
  }, []);

  // --- Auto-scrolling effect ---
  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [chat]);

  // --- Handle sending a message ---
  const sendMessage = (e) => {
    e.preventDefault();
    if (message) {
      socket.emit('send_message', { message });
      setMessage('');
      // We also emit 'stop_typing' when a message is sent
      socket.emit('stop_typing');
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
    }
  };

  // --- Handle typing indicator ---
  const handleTyping = (e) => {
    setMessage(e.target.value);

    // If no timer is running, emit 'typing'
    if (!typingTimeoutRef.current) {
      socket.emit('typing');
    } else {
      // If a timer is running, clear it
      clearTimeout(typingTimeoutRef.current);
    }

    // Set a new timer to emit 'stop_typing' after 2 seconds
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop_typing');
      typingTimeoutRef.current = null;
    }, 2000);
  };

  return (
    <div className="app-container">
      {/* User List Sidebar */}
      <div className="user-list">
        <h4>Online Users ({onlineUsers.length})</h4>
        <ul>
          {onlineUsers.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>
      </div>

      {/* Main Chat Area */}
      <div className="chat-container">
        <div className="chat-window" ref={chatWindowRef}>
          {chat.map((item, index) => {
            if (item.type === 'notification') {
              return (
                <div key={index} className="notification">
                  {item.message}
                </div>
              );
            }
            // Check if the message 'id' matches our socket's id
            const isMyMessage = item.id === socket.id;
            return (
              <div
                key={index}
                className={`message-bubble ${
                  isMyMessage ? 'my-message' : 'other-message'
                }`}
              >
                {!isMyMessage && <strong className="name">{item.name}</strong>}
                <div className="message">{item.message}</div>
              </div>
            );
          })}
        </div>

        {/* Typing Indicator */}
        <div className="typing-indicator">
          {typingUsers.length > 0 &&
            `${typingUsers.join(', ')} ${
              typingUsers.length > 1 ? 'are' : 'is'
            } typing...`}
        </div>

        <form onSubmit={sendMessage} className="message-form">
          {/* We no longer need the 'name' input */}
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={handleTyping}
            className="message-input"
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default Chat;