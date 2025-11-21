import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { getUser, TokenLogin } from '../api/allApi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [admin, setadmin] = useState([])
  const [user, setuser] = useState([])

  const navigate = useNavigate();


  useEffect(() => {
    fetchadmin();
  }, []);


  const fetchadmin = () => {
    getUser().then(res => {
      setuser(res.data)
      const filter = res.data.filter((user) => user.is_superuser)
      setadmin(filter)


    })

  }


  const handlesubmit = (event) => {
    event.preventDefault()


    TokenLogin(loginData).then(res => {
      const token = res.data.token;
      const uname = loginData.username;

      sessionStorage.setItem("username", uname);
      sessionStorage.setItem("token", token);
      const foundPerson = admin.find(user => user.username === uname);
      const foundRecruiter = user.find(user => user.username === uname);

      if (foundPerson) {
        navigate('/admin')
      }
      else if (foundRecruiter.recruiter) {
        navigate('/recruiter')
      }
      else {
        navigate('/canditate-profile')
      }
    }).catch(err => {
      toast.error('Invalid Username or Password')
    })

  }

  const handleRoleChange = (event) => {

    event.preventDefault();

    if (event.target.value === 'Recruiter') {

      navigate('/recruiter-register');
    }
    else if (event.target.value === 'New User') {
      navigate('/register')
    }
    else {
      console.log('error');

    }
  };
  return (
    <div style={{ backgroundColor: '#61045f' }}>
      <div className="container-fluid">
        <div className="row h-100 align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
          <div className="col-12 col-sm-8 col-md-6 col-lg-5 col-xl-4">
            <div className=" rounded p-4 p-sm-5 my-4 mx-3" style={{ backgroundColor: 'white' }}>
              <div className="dtext-center d-flex justify-content-center  mb-3">
                <a className="">
                  <h3 className="text-primary"><i className="fa fa-user-edit me-2"></i></h3>
                </a>
                <h3>  Login</h3>
              </div>
              <form onSubmit={handlesubmit}>
                <label htmlFor="floatingInput">Name</label>

                <div className="form-floating mb-3">
                  <input type="text" className="form-control" id="floatingInput" placeholder="username"
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        username: e.target.value,
                      })
                    }
                  />

                </div>
                <label htmlFor="floatingPassword">Password</label>

                <div className="form-floating mb-4">
                  <input type="password" className="form-control" id="floatingPassword" placeholder="Password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      })
                    }
                  />

                </div>

                <div className='text-center'>
                  <button type="submit" className="btn  w-100 mb-4">Sign In</button>
                </div>
                <div className="col-12">
                  <label className="form-label select-label">New User?</label>
                  <select
                    className="form-control-lg ms-5"

                    onChange={handleRoleChange}
                  >
                    <option value="" >Register As ?</option>
                    <option value="Recruiter">Recruiter</option>
                    <option value="New User">New User</option>

                  </select>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />

    </div>
  )
}

export default Login
