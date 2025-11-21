import React, { useEffect, useState } from "react";
import "./Admin.css";
import Canditates from "./Canditates";
import ShortlistedCanditate from "./ShortlistedCanditate";
import Chat from "./Chat";
import RecruiterAction from "./RecruiterAction";
import AddRequirements from "./AddRequirements";
import Feedback from "./Feedback";
import { getRecruiters } from "../api/allApi";
import Logout from "./Logout";

function Admin() {
  const [activesection, setactivesection] = useState("recruiter");

  const toggleSidebar = () => {
    document.querySelector(".sidebar").classList.toggle("open");
  };

  useEffect(() => {
    fetchRecruiter();
  }, [])

  const fetchRecruiter = () => {
    getRecruiters().then(res => {
      const filtered = res.data.filter((item) => item.status === true)
      setData(filtered)


    })
  }

  const [data, setData] = useState([]);



  return (
    <div className="body">
      <div className="container-fluid position-relative d-flex p-0">
        {/* Sidebar */}
        <div className="sidebar pe-4 pb-3">
          <nav className="navbar">
            <a href="#" className="navbar-brand mx-4 mb-3">
              <h3 >Resume Screening </h3>
            </a>
            <h5 className="ms-5 py-2">Admin</h5>
            <div className="navbar-nav w-100">
              <a href="#" className={`nav-item nav-link ${activesection === "recruiter" ? "active" : ""}`}
                onClick={() => { setactivesection("recruiter"), fetchRecruiter() }}>
                <i className="fa fa-users me-2"></i>Recruiters
              </a>
              <a href="#" className={`nav-item nav-link ${activesection === "actions" ? "active" : ""}`} onClick={() => setactivesection("actions")} >
                <i className="fa fa-user me-2"></i>Recruiter Actions
              </a>
              <a href="#" className={`nav-item nav-link ${activesection === "canditate" ? "active" : ""}`} onClick={() => setactivesection("canditate")} >
                <i className="fa fa-keyboard me-2"></i>Canditates
              </a>
  
              <a href="#" className={`nav-item nav-link ${activesection === "chat" ? "active" : ""}`} onClick={() => setactivesection("chat")} >
                <i className="fas fa-comments me-2"></i>Chat
              </a>
              <a href="#" className={`nav-item nav-link ${activesection === "requirement" ? "active" : ""}`} onClick={() => setactivesection("requirement")} >
                <i className="fas fa-plus-circle me-2"></i> Add Requirement
              </a>
              <a href="#" className={`nav-item nav-link ${activesection === "feedback" ? "active" : ""}`} onClick={() => setactivesection("feedback")} >
                <i className="fas fa-comment-dots me-2"></i>Feedback
              </a>

            </div>

          </nav>
          <div className="nav-footer">
            <Logout />
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {/* Navbar */}
          <nav className="navbar navbar-expand   sticky-top px-4 py-0 ">
            <a href="#" className="sidebar-toggler flex-shrink-0" onClick={toggleSidebar}>
              <i className="fa fa-bars "></i>
            </a>
          </nav>

          {/* Dashboard Section */}
          {/* Show all recruiters start*/}
          {activesection === "recruiter" && (
            <>
              <div className="container-fluid pt-4 px-4">
                <div className="bg-light text-center rounded p-4">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <h3 className="mb-0 mt-3">All recruiters</h3>
                  </div>
                  <div>
                    <div className="table-responsive">
                      <table className="table text-start align-middle table-bordered table-hover mb-0">
                        <thead>
                          <tr className="text-white">
                            <th scope="col">SI No.</th>
                            <th scope="col">User</th>
                            <th scope="col">Company</th>

                            <th scope="col">place</th>
                            <th scope="col">Description</th>
                          </tr>
                        </thead>

                        <tbody>
                          {data.map((item, index) => (
                            <tr key={item.id}>
                              <td>{index + 1}</td>
                              <td>{item.user.username}</td>
                              <td>{item.company_name}</td>
                              <td>{item.place}</td>
                              <td>{item.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Show all recruiters end*/}

          {/* Show all recruiters action start*/}


          {activesection === "actions" && (
            <RecruiterAction />
          )}

          {/* Show all recruiters action end*/}

          {/* Show all canditate start*/}

          {activesection === "canditate" && (
            <Canditates />
          )}

          {activesection === 'chat' && (
            <Chat />
          )}

          {/* Chat section end*/}


          {activesection === 'requirement' && (
            <AddRequirements />
          )}
          {activesection === 'feedback' && (
            <Feedback />
          )}

        </div>
      </div>
    </div>
  );
}

export default Admin;
