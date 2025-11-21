import React, { useState } from "react";
import "./Admin.css";
import Chat from "./Chat";
import ShortListRecriterView from "./ShortListRecriterView";
import DefineJobrole from "./DefineJobrole";
import AddFeedback from "./AddFeedback";
import { loggedRecruiter } from "../api/allApi";
import RecruiterChat from "./RecruiterChat";
import Logout from "./Logout";


function RecruiterDashboard() {
  const [activesection, setactivesection] = useState("profile");
  const [user, setuser] = useState([])

  useState(()=>{
    const fetchUser=()=>{
      loggedRecruiter().then(res=>{
        setuser(res.data)        
      })
    }

       fetchUser();
  },[])

  const toggleSidebar = () => {
    document.querySelector(".sidebar").classList.toggle("open");
  };

  
  return (
    <div className="body">
      <div className="container-fluid position-relative d-flex p-0">
        {/* Sidebar */}
        <div className="sidebar pe-4 pb-3">
          <nav className="navbar">
            <a href="#" className="navbar-brand mx-4 mb-3">
              <h3 >Resume Screening </h3>
            </a>
            <h5 className="ms-5 py-2">Recruiter</h5>
            <div className="navbar-nav w-100">
            <a href="#" className={`nav-item nav-link ${ activesection === "profile" ? "active" : "" }`} onClick={() => setactivesection("profile")} >
                <i className="fa fa-keyboard me-2"></i>Profile
              </a>
              <a href="#" className={`nav-item nav-link ${ activesection === "jobrole" ? "active" : "" }`} onClick={() => setactivesection("jobrole")} >
                <i className="fa fa-keyboard me-2"></i>Define Job
              </a>
              <a href="#" className={`nav-item nav-link ${ activesection === "shortlisted" ? "active" : "" }`} onClick={() => setactivesection("shortlisted")} >
                <i className="fa fa-keyboard me-2"></i>shortlisted
              </a>
              <a href="#" className={`nav-item nav-link ${ activesection === "chat" ? "active" : "" }`} onClick={() => setactivesection("chat")} >
                <i className="fa fa-keyboard me-2"></i>Chat
              </a>
              <a href="#" className={`nav-item nav-link ${ activesection === "addfeedback" ? "active" : "" }`} onClick={() => setactivesection("addfeedback")} >
                <i className="fa fa-keyboard me-2"></i>Add Feedback
              </a>
              
            </div>
            
          </nav>
          <div className="nav-footer">
                <Logout/>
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
          {/* profile section start*/} 

          {activesection === 'profile' && (
            <section className="vh-100" style={{backgroundColor:'#eee'}}>
            <div className="container py-5 h-100">
              <div className="row d-flex justify-content-center align-items-center h-100">
                <div className="col col-md-9 col-lg-7 col-xl-5">                
                  <div className="card" style={{borderRadius:'15px',backgroundColor:"#61045f",color:'white'}}>
                    <div className="card-body p-4 ">
                      <div>
                        <h4 className="mb-3 ms-3">{user.user?.username} </h4>                     
                      </div>
                      <div className="d-flex align-items-center mb-4">
                        <div className="flex-shrink-0">                         
                        </div>
                        <div className="flex-grow-1 ms-3">                         
                          <div className="d-flex flex-row align-items-center mb-2">
                            <p className="mb-0 me-2">{user.user?.email} |</p>
                            <p className="mb-0 me-2">{user.user?.phone}</p>
                          </div>
                          <div className="d-flex flex-row align-items-center mb-2">
                            <p className="mb-0 me-2"><strong>{user.place}</strong></p>                           
                          </div>
                          <hr/>
                          <div className="d-flex flex-row align-items-center mb-2">
                            <p className="mb-0 me-2">Company name: <strong>{user.company_name}</strong></p>                         
                          </div>
                          <div className="d-flex flex-row align-items-center mb-2">
                            <p className="mb-0 me-2">{user.description}</p>                        
                          </div>                   
                        </div>
                      </div>                     
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          )}

          {/* profile section end*/}

          {/* Show short listed canditate start*/}
          {activesection === "shortlisted" && (
            <ShortListRecriterView/>
          )}
          {/* Show all listed canditate end*/}

          {/* Chat section start*/}
          {activesection === 'chat' && (
            <RecruiterChat/>
          )}
          {/* Chat section end*/}

          {activesection === 'jobrole' && (
            <DefineJobrole/>
          )}

          {activesection === 'addfeedback' && (
            <AddFeedback/>
          )}

        </div>
      </div>
    </div>
  );
}

export default RecruiterDashboard;
