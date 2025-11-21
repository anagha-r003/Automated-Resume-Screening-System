import React, { useState } from "react";
import { getExperience, getQualification, getSkill, jobRoleAdd } from "../api/allApi";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



function DefineJobrole() {
  const [jobRole, setJobRole] = useState("");
  const [internship, setInternship] = useState({count:'',internship:''});
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState('');
  const [availableExperience, setAvailableExperience] = useState([]);
  const [selectedQualifications, setSelectedQualifications] = useState('');
  const [availableQualifications, setAvailableQualifications] = useState([]);
  const [skills, setskills] = useState([])
  const [selectedSkillsId, setSelectedSkillsId] = useState([]);
  const [showSkill, setshowSkill] = useState([])

  const fetchQualification = () => {
    getQualification().then(res => {
      setAvailableQualifications(res.data)
    })
  }

  const fetchExperience = () => {
    getExperience().then(res => {
      setAvailableExperience(res.data)
    })
  }

  const fetchSkill = () => {
    getSkill().then(res => {
      setskills(res.data)
    })
  }
  
  useState(() => {
    fetchSkill();
    fetchExperience();
    fetchQualification();
  }, [])


  const handleSelectSkill = (skill) => {
    if (!selectedSkills.includes(skill)) {
      setshowSkill([...showSkill, skill]);
      setSelectedSkills([...selectedSkills, skill.title]);
      setSelectedSkillsId([...selectedSkillsId, skill.id])
    }
  };

  const handleRemoveSkill = (skill) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill.title));
    setSelectedSkillsId(selectedSkillsId.filter((s) => s != skill.id))
    setshowSkill(showSkill.filter((s) => s.id != skill.id))

  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      job_role: jobRole,
      skills: selectedSkillsId,
      internship: internship.internship,
      employee_count: internship.count,
      experience: selectedExperience,
      qualification: selectedQualifications

    }
    if(!data.job_role){
      toast.warning('Job Name Required')
    }
    else{

      jobRoleAdd(data).then(res => {

        toast.success('Job role added')
        setSelectedExperience([])
        setSelectedQualifications([])
        setInternship({count:'',internship:''})
        setJobRole('')
        setshowSkill([]);
        setSelectedSkills([]);
        setSelectedSkillsId([])
        
  
      }).catch(err=>{
            console.log(err);
            toast.error(err.response.data, 'error adding job role')
            
          })

    }
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center p-5"
      style={{ minHeight: "100vh" }}
    >
      <div className="p-4 col-lg-10 col-md-12">
        <div className="card shadow-lg">
          <div className="card-body p-4">
            <form onSubmit={(e) => e.preventDefault()}>
              {/* Job Role Input */}
              <div className="mb-4 mt-2">
                <label htmlFor="jobRoleInput" className="form-label">
                  Job Role Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="jobRoleInput"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="Enter job role name"
                  required
                />
              </div>

              {/* Internship Input */}
              <div className="mb-4 mt-2">
                <label htmlFor="internshipInput" className="form-label">
                  Add Internship
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="internshipInput"
                  value={internship.internship}
                  onChange={(e) => setInternship({...internship,internship:e.target.value})}
                  placeholder="Enter internship"
                />
              </div>


              <div className="mb-4 mt-2">
                <label htmlFor="empcount" className="form-label">
                  Add Employee Count
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="empcount"
                  value={internship.count}
                  onChange={(e) => setInternship({...internship,count:e.target.value})}
                  placeholder="Enter Employee count"
                />
              </div>


              {/* Experience Section */}
              <div className="mb-4">
                <label htmlFor="experienceDropdown" className="form-label ">
                  Select Experience
                </label>
                <select
                  className="form-select"
                  id="experienceDropdown"
                  value={selectedExperience}
                  onChange={(e) => setSelectedExperience(e.target.value)}
                >
                  <option value="">Choose Experience</option>
                  {availableExperience.map((exp) => (
                    <option key={exp.id} value={exp.id}>
                      {exp.experience}
                    </option>
                  ))}
                </select>
              </div>

              {/* Qualifications Section */}
              <div className="mb-4">
                <label htmlFor="qualificationDropdown" className="form-label">
                  Select Qualification
                </label>
                <select
                  className="form-select"
                  id="qualificationDropdown"
                  value={selectedQualifications}
                  onChange={(e) => setSelectedQualifications(e.target.value)}
                >
                  <option value="">Choose Qualification</option>
                  {availableQualifications.map((qual) => (
                    <option key={qual.id} value={qual.id}>
                      {qual.qualification}
                    </option>
                  ))}
                </select>
              </div>

              {/* Skills Section */}
              <div className="row">
                {/* Selected Skills */}
                <div className="col-lg-6 mb-4">
                  <h5>Selected Skills</h5>
                  <div className="border rounded p-4" style={{ minHeight: "200px", overflowY: "auto" }} >
                    {selectedSkills.length > 0 ? (
                      showSkill.map((skill, index) => (
                        <div key={index} className="d-flex justify-content-between align-items-center border-bottom py-2 px-3 mt-2" style={{ height: "40px" }} >
                          <span>{skill.title}</span>
                          <button className="btn btn-danger btn-sm" onClick={() => handleRemoveSkill(skill)} >
                            Remove
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted text-center my-2">
                        No skills selected yet.
                      </p>
                    )}
                  </div>
                </div>

                {/* Available Skills */}
                {/* Available Skills */}
                <div className="col-lg-6 mb-4">
                  <h5>Available Skills</h5>
                  <div className="border rounded p-4" style={{ minHeight: "200px", overflowY: "auto" }} >
                    {skills
                      .filter((skill) => !selectedSkills.includes(skill.title)) // Filter out selected skills
                      .map((skill, index) => (
                        <div key={index} className="d-flex justify-content-between align-items-center border-bottom py-2 px-3 mt-2" style={{ height: "40px" }} >
                          <span>{skill.title}</span>
                          <button className="btn btn-success btn-sm" onClick={() => handleSelectSkill(skill)}>
                            Add
                          </button>
                        </div>
                      ))}
                    {skills.filter((skill) => !selectedSkills.includes(skill.title))
                      .length === 0 && (
                        <p className="text-muted text-center my-2">
                          No available skills left.
                        </p>
                      )}
                  </div>


                </div>
              </div>





              <button type="submit" className="btn btn-primary" onClick={handleSubmit}>
                Save Job Role
              </button>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer />

    </div>
  );
}

export default DefineJobrole;
