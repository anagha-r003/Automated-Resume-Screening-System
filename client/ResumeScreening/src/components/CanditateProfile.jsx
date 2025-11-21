import React, { useEffect, useState } from "react";
import AddFeedback from "./AddFeedback";
import Modal from "react-bootstrap/Modal";
import { Button } from "react-bootstrap";
import { getFeedback, getNotification, loggedUser, Textextract, uploadResume } from "../api/allApi";
import RecruiterChat from "./RecruiterChat";
import { useNavigate } from "react-router-dom";
import Logout from "./Logout";
import './CandidateProfile.css'
import { toast, ToastContainer } from "react-toastify";
import { get, ref, update } from "firebase/database";
import { database } from "../api/firebase";
import Loader from "./Loader";

function CandidateProfile() {
  const [result, setResult] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showNotification, setShowNotification] = useState(false);
  const [user, setuser] = useState([])
  const [addFile, setaddFile] = useState({
    file: ''
  })
  const [selectedCoverLetter, setSelectedCoverLetter] = useState("");
  const [showCoverLetter, setShowCoverLetter] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const fetchNotification = () => {
    getNotification().then(res => {
      setNotifications(res.data)
    })
  }


  const handleCoverLetterOpen = () => {
    setShowNotification(false);
    setShowCoverLetter(true);
  };



  const handleCoverLetterClose = () => setShowCoverLetter(false);

  const [feedbacks, setFeedbacks] = useState([]);



  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <i
          key={i}
          className={`fa${i < rating ? 's' : 'r'} fa-star`}
          style={{ color: i < rating ? '#f39c12' : '#dcdcdc' }}
        ></i>
      );
    }
    return stars;
  };


  const fetchFeedback = () => {
    getFeedback().then(res => {
      const filter = res.data.slice(-5)
      setFeedbacks(filter)
    })
  }
  const handleNotificationOpen = () => setShowNotification(true);
  const handleNotificationClose = () => setShowNotification(false);


  const fetchData = () => {
    loggedUser().then(res => {
      setuser(res.data)
    })
  }


  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();
  
    try {
      const data = new FormData();
      data.append("file", addFile.file);

      const res = await Textextract(data);

      const dbRef = ref(database, "Resume");
      await update(dbRef, { predict_flag: "1",cv:res.data.text });
    

      let conditionMet = false;
      const timeout = 30000; 
      const startTime = Date.now();

      try {
        while (!conditionMet) {
          const currentTime = Date.now();
        
          if (currentTime - startTime > timeout) {
            alert("Session Timeout")
            break;
            
          }

          const dbRef = ref(database, `Resume`);

          const snapshot = await get(dbRef);
          const data = snapshot.val();          
          if (data.result_flag === "1") {
            conditionMet = true;
            const result = ref(database, `Resume/result`);
            const des = await get(result);
            const  data= des.val();
            setResult(data.result)
            await update(dbRef,{result_flag:'0'})
            
            try{
            const uploadRes = await uploadResume({
              job:data.result,
              text: res.data.text,
              total_pages: res.data.total_pages,
            });
            setaddFile({ file: null }); 
            setLoading(false)
            
            navigate("/resume-result", { state: { responseData: uploadRes.data } });
          }catch{
      
            alert('No Job role found')
            setLoading(false)
          }
          } else {
            await new Promise((resolve) => setTimeout(resolve, 1000)); 
          }
        }

        if (!conditionMet) {
          const predict = ref(database, `Resume`);
          await update(predict, {predict_flag:'0'});
         
          alert("server error please try again")
          setLoading(false)
        }
      } catch (error) {
        alert("Error fetching data:");
        setLoading(false)
       
      }


    } catch (err) {
      alert("Unexpected error occurred");
      setLoading(false)
    }
  };
  

  useEffect(() => {
    fetchData();
    fetchFeedback();
    fetchNotification();
  }, [])


  if(loading){
    return(
      <>
      <Loader/>
      </>
    )
  }

  return (
    <>
      <ToastContainer />
      <nav className="navbar navbar-expand-lg navbar-custom">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon toggler-icon-custom"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <h3 className="nav-link active brand-title">Resume Screening</h3>
              </li>
            </ul>

            <ul className="navbar-nav mb-2 mb-lg-0">
              {[
                { name: "Home", id: "home" },
                { name: "Chat", id: "chat" },
                { name: "Feedback", id: "feedback" },
                {
                  name: "Notification",
                  id: "notification",
                  onClick: handleNotificationOpen,
                },
              ].map((item) => (
                <li className="nav-item" key={item.id}>
                  <a
                    href="#"
                    className={`nav-link me-3 nav-link-custom ${activeSection === item.id ? "active-nav-link" : ""
                      }`}
                    onClick={() =>
                      item.onClick ? item.onClick() : setActiveSection(item.id)
                    }
                  >
                    {item.name}
                  </a>
                </li>
              ))}

              <li className="nav-item">
                <a href="#"><Logout /></a>
              </li>
            </ul>
          </div>
        </div>
      </nav>


      <main style={{ minHeight: '100vh' }}>
        {activeSection === 'home' && (
          <div className="profile-div ">
            <div className="row w-100">
              <div className="col-md-6 col-sm-12 col-12 mt-2">
                <h1 className="custome-h1 ms-5">Welcome {user.username} to Resume Screening</h1>
              </div>
            </div>

            <div className="row w-100 ">
              <div className="col-md-6 col-sm-12 col-12 ">
                <div className="resume-card">
                  <p className="resume-quote">
                    "Your resume is your first impression. Make it count."
                  </p>
                  <div className="basic-info">
                    <p>Name : {user.username}</p>
                    <p>Email :{user.email} </p>
                    <p>Phone :{user.phone} </p>
                    <p>Location:{user.place}</p>
                  </div>
                  <form onSubmit={handleSubmit}>
                    <input
                      type="file"
                      id="resumeUpload"
                      className="custom-file-input"
                      onChange={(e) =>
                        setaddFile({
                          ...addFile,
                          file: e.target.files[0],
                        })
                      }
                      required
                    />

                    <button type="submit" className="custom-upload-label w-100">
                      {loading? 'loading..':'upload'}
                    </button>
                  </form>


                </div>
              </div>
            </div>
          </div>
        )}
        {activeSection === "chat" && (
          <div>
            <RecruiterChat />
          </div>
        )}

        {activeSection === "feedback" && (
          <div className="row">
            <div className="col-md-6">
              <AddFeedback />
            </div>
            <div className="col-md-6 p-5">
              <div className="h-100 rounded p-4">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h4 className="mb-4">Feedbacks</h4>
                </div>
                {feedbacks.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="d-flex w-100 align-items-center border-bottom py-3"
                  >
                    <div className="w-100 ms-3">
                      <h4 className="mb-2">{feedback.user.username}</h4>

                      <div className="d-flex w-100 justify-content-between">

                        <h6 className="mb-0">{feedback.feedback}</h6>
                        <div style={{ position: 'absolute', right: '50px' }}>
                          {renderStars(feedback.rating)}
                        </div>
                      </div>
                      <span>{feedback.comment}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <Modal show={showNotification} onHide={handleNotificationClose} centered>
          <Modal.Header closeButton>
            <Modal.Title className="text-white">Notifications</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {notifications.length > 0 ? (
              notifications.map((item) => (
                <div key={item.id} className="p-3 border-bottom">
                  <div className="text-white"><h4>You Have A Notification From {item.recruiter?.username}</h4></div>
                  <p className="text-white">
                    {new Date(item.date).toISOString().split("T")[0]}{" "}
                    {new Date(item.date).getHours()}:
                    {String(new Date(item.date).getMinutes()).padStart(2, "0")}
                  </p>
                  <br />
                  <Button
                    variant="primary"
                    size="sm"
                    className="mt-2"
                    onClick={() => { handleCoverLetterOpen(item.coverletter), setSelectedCoverLetter(item.cover_letter) }}
                  >
                    View
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-center text-muted">No notifications available</p>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleNotificationClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Cover Letter Modal */}
        <Modal show={showCoverLetter} onHide={handleCoverLetterClose} centered backdrop="static">

          <Modal.Header closeButton>
            <Modal.Title className="text-white">Offer Letter</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="text-white" dangerouslySetInnerHTML={{ __html: selectedCoverLetter }} />

          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCoverLetterClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </main>
    </>
  );
}

export default CandidateProfile;