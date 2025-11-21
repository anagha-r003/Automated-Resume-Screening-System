import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Adduser } from '../api/allApi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Register() {

  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();

  const [user, setuser] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    place: '',
  })


  const handleRegisterClick = () => {
    const data = {
      username: user.username,
      email: user.email,
      phone: user.phone,
      password: user.password,
      place: user.place,
    }
    if (!data.username || !data.email || !data.phone || !data.password || !data.place) {
      toast.warning('All fields recuired!!')
    }
    else {
      Adduser(data).then(res => {
        navigate('/')
        toast.success('Registeration Succcess')
      }).catch(err => {
        const errors = err.response.data;
        const errorMessages = Object.values(errors).flat();
        const firstError = errorMessages[0];
        toast.error(firstError || 'An unexpected error occurred!');

      })
    }
  };

  return (
    <>
      <section className=" py-5" style={{ backgroundColor: '#61045f' }}>
        <div className="mask d-flex align-items-center h-100 gradient-custom-3">
          <div className="container h-100">
            <div className="row d-flex justify-content-center align-items-center h-100">
              <div className="col-12 col-md-9 col-lg-7 col-xl-6">
                <div className="card" style={{ borderRadius: '15px' }}>
                  <div className="card-body p-5">
                    <h2 className="text-uppercase text-center mb-5">Create an account</h2>

                    <form>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example1cg"> Username</label>
                        <input type="text" className="form-control form-control-lg"
                          onChange={(e) =>
                            setuser({
                              ...user,
                              username: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example3cg"> Email</label>
                        <input type="email" className="form-control form-control-lg"
                          onChange={(e) =>
                            setuser({
                              ...user,
                              email: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cdg">Phone</label>
                        <input type="tel" className="form-control form-control-lg"
                          onChange={(e) =>
                            setuser({
                              ...user,
                              phone: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cdg">Place</label>
                        <input type="text" className="form-control form-control-lg"
                          onChange={(e) =>
                            setuser({
                              ...user,
                              place: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="form3Example4cg">Password</label>
                        <input type="password" className="form-control form-control-lg"
                          onChange={(e) =>
                            setuser({
                              ...user,
                              password: e.target.value,
                            })
                          }
                        />
                      </div>


                      <div className="d-flex justify-content-center">
                        <button type="button" data-mdb-button-init onClick={handleRegisterClick}
                          data-mdb-ripple-init className="btn btn-success btn-block btn-lg gradient-custom-4 text-body">Register</button>
                      </div>

                      <p className="text-center text-muted mt-5 mb-0">Have already an account? <a href="/"
                        className="fw-bold text-body"><u>Login here</u></a></p>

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

export default Register
