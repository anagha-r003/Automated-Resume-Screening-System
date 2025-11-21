import React, { useEffect, useState, useRef } from "react";
import { addMessageUrl, getMessageUrl, getUser } from "../api/allApi";

function Chat() {
  const [islogged, setislogged] = useState(false)
  const [selectedChat, setSelectedChat] = useState(null);
  const [users, setusers] = useState([]);
  const [addMessage, setaddMessage] = useState({ message: "" });
  const [message, setmessage] = useState([]);
  const uname = sessionStorage.getItem("username");
  const [recruiter, setrecruiter] = useState([])
  const [candidate, setcandidate] = useState([])
  const [selected, setSelected] = useState('');

  const handleListClick = (type) => {
    setSelected(type);
  };
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchUser();
    try {
      const token = sessionStorage.getItem('token')
      setislogged(true)
    }
    catch {
      setislogged(false)

    }
  }, []);

  const handleUserClick = (userId) => {
    setSelectedChat(userId);
    fetchMessage(userId);
  };

  const fetchUser = () => {
    getUser().then((res) => {
      const filteredData = res.data.filter(item => item.username !== uname);
      setusers(filteredData)
      const recruiterFilter = res.data.filter(item => item.recruiter);
      const candidateFilter = res.data.filter(item => item.username !== uname && item.recruiter === false);

      setrecruiter(recruiterFilter)
      setcandidate(candidateFilter);
    });
  };

  const handleAddmessage = (event) => {
    event.preventDefault();
    addMessageUrl(addMessage, selectedChat).then((res) => {
      setaddMessage({ message: "" });
      fetchMessage(selectedChat);

    });
  };

  useEffect(() => {
    let interval;
    if (selectedChat) {
      interval = setInterval(() => {
        fetchMessage(selectedChat);
      }, 3000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [selectedChat]);

  const fetchMessage = (id) => {
    getMessageUrl(id).then((res) => {
      const sortedDataAsc = [...res.data].sort((a, b) => a.id - b.id);
      setmessage(sortedDataAsc);

      scrollToBottom();
    });
  };

  const scrollToBottom = () => {

    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };





  return (
    <div className="container-fluid vh-100 p-5" style={{ backgroundColor: "#fafdff" }}>
      <div className="row h-100">

        <div className="col-md-4 col-lg-3 p-1 border-end" style={{ overflowY: "auto" }}>
          <div className="p-3 text-white" style={{ backgroundColor: "#3A6D8C" }}>
            <h5 className="mb-0">Chats</h5>
          </div>

          <ul className="list-group list-group-flush">
            <li
              className="list-group-item"
              style={{ cursor: "pointer" }}
              onClick={() => handleListClick('recruiter')}
            >
              Recruiter
            </li>
            <li
              className="list-group-item"
              style={{ cursor: "pointer" }}
              onClick={() => handleListClick('candidate')}
            >
              Candidate
            </li>
          </ul>

          <hr />

          {selected === 'recruiter' && (
            <ul className="list-group list-group-flush mt-3">
              {recruiter.map((user) => (
                <li
                  key={user.id}
                  className={`list-group-item ${selectedChat === user.id ? "active" : ""}`}
                  onClick={() => handleUserClick(user.id)}
                  style={{ cursor: "pointer" }}
                >
                  {user.username}
                </li>
              ))}
            </ul>
          )}

          {selected === 'candidate' && (

            <ul className="list-group list-group-flush mt-3">
              {candidate.map((user) => (
                <li
                  key={user.id}
                  className={`list-group-item ${selectedChat === user.id ? "active" : ""}`}
                  onClick={() => handleUserClick(user.id)}
                  style={{ cursor: "pointer" }}
                >
                  {user.username}
                </li>
              ))}
            </ul>
          )}
        </div>


        <div className="col-md-8 col-lg-9 p-1">
          {selectedChat ? (
            <div className="d-flex flex-column h-100">
              <div className=" text-white p-3" style={{ backgroundColor: "#3A6D8C" }}>
                <h6 className="mb-0">
                  {users.find((user) => user.id === selectedChat)?.username}
                </h6>
              </div>
              <div
                className="flex-grow-1 p-3"
                style={{ overflowY: "scroll", backgroundColor: "#f8f9fa", marginBottom: "70px", height: '80vh', scrollbarColor: 'transparent transparent' }}
              >
                {message.map((item) => (
                  <div
                    key={item.id}
                    className={`d-flex ${item.sender !== uname ? "justify-content-start" : "justify-content-end"
                      } mb-2`}
                  >
                    <div
                      className={`p-2 rounded ${item.sender === uname ? "bg-secondary text-white" : "bg-primary text-white"
                        }`}
                      style={{ maxWidth: "70%" }}
                    >
                      {item.message}
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </div>
              <div className="p-3 border-top bg-light" style={{ position: "fixed", bottom: "0", width: "60%" }}>
                <div className="input-group">
                  <form className="input-group" onSubmit={handleAddmessage}>
                    <input
                      type="text"
                      value={addMessage.message}
                      className="form-control"
                      placeholder="Type a message"
                      required
                      onChange={(e) =>
                        setaddMessage({
                          ...addMessage,
                          message: e.target.value,
                        })
                      }
                    />
                    <button className="btn" type="submit">
                      <i className="fas fa-paper-plane"></i>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <div className="d-flex justify-content-center align-items-center h-100 bg-light">
              <p className="text-muted">Select a chat to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Chat;
