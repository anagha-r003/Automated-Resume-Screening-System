import React from 'react'
import {BrowserRouter as Router , Routes, Route} from 'react-router-dom'
import Admin from './components/Admin'
import RecruiterDashboard from './components/RecruiterDashboard'
import CanditateProfile from './components/CanditateProfile'
import Login from './components/Login'
import Register from './components/Register'
import RecruiterRegister from './components/RecruiterRegister'
import Result from './components/Result'
import PrivateRoute from './components/PrivateRoute'


function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Login/>} />
          <Route path='/recruiter-register' element={<RecruiterRegister/>} />
          <Route path='/register' element={<Register/>} />

          <Route element={<PrivateRoute/>}>
            <Route path="/admin" element={<Admin />} />
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path='/canditate-profile' element={<CanditateProfile/>}/>
            <Route path='/resume-result' element={<Result/>} />
  
          </Route>
        </Routes>
      </Router>
      
    </div>
  )
}

export default App
