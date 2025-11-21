import React, { useEffect, useState, useRef } from "react";
import { addMessageUrl, getMessageUrl, getUser } from "../api/allApi";
import './Recruiterchat.css'

function RecruiterChat() {
  const [selectedChat, setSelectedChat] = useState(null); 
  const [users, setUsers] = useState([]); 
  const [addMessage, setAddMessage] = useState({ message: "" });
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null); 

  const uname = sessionStorage.getItem("username");

  useEffect(() => {
    fetchUsers();
  }, []);

  
  useEffect(() => {
    let interval;
    if (selectedChat) {
      interval = setInterval(() => {
        fetchMessages(selectedChat);
      }, 3000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [selectedChat]);

 
  const fetchUsers = () => {
    getUser().then((res) => {
      const filteredUsers = res.data.filter((user) => user.is_superuser);
      setUsers(filteredUsers);
    });
  };

 
  const handleUserClick = (userId) => {
    setSelectedChat(userId);
    fetchMessages(userId);
  };

 
  const fetchMessages = (userId) => {
    getMessageUrl(userId).then((res) => {
      const sortedMessages = [...res.data].sort((a, b) => a.id - b.id);
      setMessages(sortedMessages);
      scrollToBottom();
    });
  };

  const handleAddMessage = (event) => {
    event.preventDefault();
    addMessageUrl(addMessage, selectedChat).then(() => {
      setAddMessage({ message: "" });
      fetchMessages(selectedChat);
    });
  };

 
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="custom-chat-container d-flex flex-column flex-md-row vh-100  text-white mt-5">
     
      <aside className="custom-sidebar d-flex flex-column" style={{ minHeight: '100vh' }}>
        <div className="search-box position-relative p-3">
          <h5 className="text-center">Chat with Admin </h5>
        </div>

        <div className="user-list flex-grow-1 overflow-auto p-3">
          {users.length > 0 ? (
            users.map((user, index) => (
              <div
                key={index}
                className={`list-group-item list-group-item-action d-flex align-items-center  text-dark rounded mb-2 ${selectedChat === user.id ? "active bg-secondary" : ""}`}
                onClick={() => handleUserClick(user.id)}
                style={{ cursor: "pointer" }}
              >
                <div className="avatar bg-light text-dark rounded-circle d-flex align-items-center justify-content-center me-3">
                  <i className="fas fa-user"></i>
                </div>
                <div>
                  <p className="mb-0 fw-bold text-white">{user.username}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No users available</p>
          )}
        </div>
      </aside>
      <main className="custom-chat-window flex-grow-1 d-flex flex-column">
        <header className="d-flex justify-content-between align-items-center  p-3 border-bottom border-secondary">
          <div className="d-flex align-items-center">
            <i className="fa fa-user-circle fs-3 text-white me-2"></i>
            <p className="mb-0 fs-5 fw-bold">{selectedChat ? users.find((user) => user.id === selectedChat).username : "Select a User"}</p>
          </div>
        </header>

        <div className="custom-messages flex-grow-1 p-3 overflow-auto">
          {messages.length > 0 ? (
            messages.map((msg, index) => (
              <div key={index} className={`d-flex align-items-start ${msg.sender !== uname ? "" : "justify-content-end"} mb-3`}>
                {msg.sender !== uname && (
                  <div className="avatar bg-secondary text-dark  rounded-circle d-flex align-items-center justify-content-center me-2">
                    <i className="fas fa-user "></i>
                  </div>
                )}
                <div className={`chat-bubble ${msg.sender !== uname ? "bg-secondary text-dark" : "bg-dark text-white"} p-2 rounded`}>
                  {msg.message}
                </div>

              </div>
            ))
          ) : (
            <div className="text-center">No messages yet. Start chatting!</div>
          )}
          <div ref={messagesEndRef} />
        </div>


        <footer className="chat-input-container d-flex align-items-center  p-3 border-top border-secondary">
          <form className="d-flex align-items-center w-100" onSubmit={handleAddMessage}>
            <input
              type="text"
              placeholder={`Message ${selectedChat ? users.find((user) => user.id === selectedChat).name : ""}...`}
              className="form-control flex-grow-1   rounded px-3"
              value={addMessage.message}
              onChange={(e) => setAddMessage({ message: e.target.value })}
            />
            <button type="submit" className="btn ms-2">
              <i className="fa fa-paper-plane text-white fs-4"></i>
            </button>
          </form>
        </footer>
      </main>
    </div>
  );
}

export default RecruiterChat;