import React, { useState } from 'react'
import { data, useNavigate } from 'react-router-dom'
import { recruiterAdd } from '../api/allApi'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function RecruiterRegister() {

  const [recruiter, setrecruiter] = useState({
    username: '',
    password: '',
    email: '',
    phone: '',
    place: '',
    company_name: '',
    description: ''
  })

  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!recruiter.username || !recruiter.email || !recruiter.phone || !recruiter.password || !recruiter.place || !recruiter.company_name || !recruiter.description) {
      toast.warning('All fields recuired!!')
    }
    else {

      recruiterAdd(recruiter).then(res => {
        setrecruiter({
          username: '',
          password: '',
          email: '',
          phone: '',
          place: '',
          company_name: '',
          description: ''
        })
        navigate('/')
        toast.success('Registeration Succcess')
      }).catch(err => {
        const errors = err.response.data;


        const errorMessages = Object.values(errors).flat();
        const firstError = errorMessages[0];
        toast.error(firstError || 'An unexpected error occurred!');




      })
    }





  }
  return (

    <>

      <section className=" py-5" style={{ backgroundColor: '#3A6D8C' }}>
        <div className="mask d-flex align-items-center h-100 gradient-custom-3">
          <div className="container h-100">
            <div className="row d-flex justify-content-center align-items-center h-100">
              <div className="col-12 col-md-9 col-lg-7 col-xl-6">
                <div className="card" style={{ borderRadius: '15px' }}>
                  <div className="card-body p-5">
                    <h2 className="text-uppercase text-center mb-5">Create an recruiter account</h2>

                    <form onSubmit={handleSubmit}>
                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example1cg"> Username</label>
                        <input type="text" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              username: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example3cg"> Email</label>
                        <input type="email" id="form3Example3cg" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              email: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cdg">Phone</label>
                        <input type="tel" id="form3Example4cdg" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              phone: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cdg">Place</label>
                        <input type="text" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              place: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cg">Password</label>
                        <input type="password" id="form3Example4cg" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              password: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example1cg">Company Name</label>
                        <input type="text" id="form3Example1cg" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              company_name: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cdg">Description</label>
                        <input type="text" className="form-control form-control-lg"
                          onChange={(e) =>
                            setrecruiter({
                              ...recruiter,
                              description: e.target.value,
                            })
                          }
                        />
                      </div>


                      <div className="d-flex justify-content-center">
                        <button type="submit" data-mdb-button-init

                          data-mdb-ripple-init className="btn btn-success btn-block btn-lg gradient-custom-4 text-body">Register</button>
                      </div>

                    </form>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ToastContainer />


    </>
  )
}

export default RecruiterRegister
