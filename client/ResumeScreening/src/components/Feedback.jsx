import React, { useEffect, useState } from 'react';
import { getFeedback } from '../api/allApi';

function Feedback() {
  const [activeSection, setactiveSection] = useState('recruiter-feedback');
  const [candidate, setcandidate] = useState([])
  const [recruiter, setrecruiter] = useState([])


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
      const filter = res.data.filter((item) => item.user.recruiter)
      setrecruiter(filter)
      const filteruser = res.data.filter((item) => item.user.recruiter == false)
      setcandidate(filteruser)


    })
  }
  useEffect(() => {
    fetchFeedback();

  }, [])
  return (
    <div className="container-fluid pt-4 px-4 mt-5">
      <div className="row g-4">
        <div className="col-sm-12 col-md-6 col-xl-12">
          <div className="h-100 rounded p-4">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <h4 className="mb-4">Feedbacks</h4>
            </div>
            <div className="">
              <button className='btn me-5 mb-3 ' onClick={() => setactiveSection('recruiter-feedback')}>Recruiter</button>
              <button className='btn mb-3' onClick={() => setactiveSection('canditate-feedback')}>Candidate</button>
            </div>
            {activeSection === 'recruiter-feedback' && (
              <>
                <h2>Recruiter Feedbacks</h2>

                {recruiter.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="d-flex w-100 align-items-center border-bottom py-3"
                  >
                    <div className="w-100 ms-3">
                      <div className="d-flex w-100 justify-content-between">
                        <h5 className="mb-0">{feedback.user.username}</h5>
                        <div style={{ position: 'absolute', right: '50px' }}>
                          {renderStars(feedback.rating)}
                        </div>
                      </div>
                      <span>{feedback.feedback}</span>
                    </div>
                  </div>
                ))}
              </>
            )}


            {activeSection === 'canditate-feedback' && (
              <>
                <h2>Candidate Feedbacks</h2>
                {candidate.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="d-flex w-100 align-items-center border-bottom py-3"
                  >
                    <div className="w-100 ms-3">
                      <div className="d-flex w-100 justify-content-between">
                        <h5 className="mb-0">{feedback.user.username}</h5>
                        <div style={{ position: 'absolute', right: '50px' }}>
                          {renderStars(feedback.rating)}
                        </div>
                      </div>
                      <span>{feedback.feedback}</span>
                    </div>
                  </div>
                ))}
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;