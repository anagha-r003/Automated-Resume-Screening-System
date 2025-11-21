import React, { useEffect, useState } from "react";
import { addCoverletter, getJobrole, getShortlisted } from "../api/allApi";
import { toast, ToastContainer } from "react-toastify";

function ShortListRecriterView() {

  const [jobRoles, setJobRoles] = useState([]);
  const [coverletter, setcoverletter] = useState({ cover_letter: '' })
  const [selectedcandidates, setselectedCandidates] = useState([]);

  const [selectedJob, setSelectedJob] = useState(null);
  const [candidate, setcandidate] = useState([]);


  const fetchJobrole = () => {
    getJobrole().then(res => {
      setJobRoles(res.data)
    }).catch(err=>{
      toast.error(err.response.data)
    })
  }

  useEffect(() => {
    fetchJobrole()
  }, [])

  const fetchShortlisted = (id) => {
    getShortlisted(id).then(res => {
      const sortedData = res.data.sort((a, b) => b.score - a.score);
      setcandidate(sortedData)
   
      
    }).catch(err=>{
     
      toast.error(err.response.data)
      
    })
  }

  const handleCoverlettersubmission = (event) => {
    event.preventDefault();
    addCoverletter(coverletter, selectedcandidates).then(res => {
      setcoverletter({ cover_letter: '' })
      toast.success('cover letter send')
    })

  }

  return (
    <div className="container-fluid pt-4 px-4">
      <ToastContainer />
      <div className="bg-light text-center rounded p-4">
        {/* Job Roles Section */}
        {!selectedJob ? (
          <>
            <h3 className="mb-4">Available Job Roles</h3>
            <div className="row">
              {jobRoles.map((job) => (
                <div key={job.id} className="col-md-4 mb-3">
                  <div
                    className="card job-card text-center p-3 shadow-sm"
                    onClick={() => { setSelectedJob(job), fetchShortlisted(job.id) }}
                    style={{
                      cursor: "pointer",
                      transition: "0.3s",
                      border: "1px solid #ddd",
                      borderRadius: "10px",
                      background: "#f8f9fa",
                    }}
                  >
                    <h5 className="card-title">{job.job_role}</h5>
                    <p className="text-muted">{job.skills.map((skill) => skill.title).join(', ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>

            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="mb-0">Candidates for {selectedJob.job_role}</h3>
              <button className="btn btn-secondary" onClick={() => setSelectedJob(null)}>
                Back to Job Roles
              </button>
            </div>

            <div className="table-responsive">
              <table className="table text-start align-middle table-bordered table-hover mb-0">
                <thead>
                  <tr className="bg-dark text-white">
                    <th scope="col">SI No.</th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Place</th>
                    <th scope="col">Score</th>
                    <th scope="col">Skills</th>
                    <th scope="col">resume</th>
                    <th scope="col">Shortlist</th>
                  </tr>
                </thead>
                <tbody>
                  {candidate.length > 0 ? (
                    candidate.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.user?.username}</td>
                        <td>{item.user?.email}</td>
                        <td>{item.user?.phone}</td>
                        <td>{item.user?.place}</td>
                        <td>{item.score}</td>
                        <td>{item.current_skill.map((skill) => skill.title).join(', ')}</td>
                        <td><a href={'http://127.0.0.1:8000/'+item.resume_file}>view</a></td>

                        <td>
                          <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdrop" onClick={() => setselectedCandidates(item.user.id)}>
                            Shortlist
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center text-danger">
                        No eligible candidates found!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
      <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5 text-white" id="staticBackdropLabel">Send a Selection Letter</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form onSubmit={handleCoverlettersubmission}>
              <div className="modal-body ">
                <textarea type="text" className="form-control" id="floatingInput" placeholder="Selection Letter" style={{ height: '50vh' }}
                  value={coverletter.cover_letter}
                  onChange={(e) => setcoverletter({ ...coverletter, cover_letter: e.target.value })}
                />
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-secondary" data-bs-dismiss="modal">Send</button>

              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShortListRecriterView;
