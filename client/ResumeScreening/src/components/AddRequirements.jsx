import React, { useState } from "react";
import { addExperience, addQualification, addSkill, deleteExperience, DeleteFields, deleteQualificaiton, deleteSkill, getExperience, getFields, getQualification, getSkill, postFields } from "../api/allApi";
import { toast, ToastContainer } from "react-toastify";
function AddRequirements() {
  const [activeForm, setActiveForm] = useState("skills");
  const [skills, setSkills] = useState({ title: '' });
  const [field, setfield] = useState({ name: '' });
  const [getfield, setgetfield] = useState([]);
  const [qualifications, setQualifications] = useState({ qualification: '' });
  const [experience, setExperience] = useState({ experience: '' });
  const [getSkills, setgetSkills] = useState([])
  const [experienceGet, setexperienceGet] = useState([])
  const [qualificationGet, setqualificationGet] = useState([])


  const fetchQualification = () => {
    getQualification().then(res => {
      setqualificationGet(res.data)
    })
  }

  const fetchExperience = () => {
    getExperience().then(res => {
      setexperienceGet(res.data)
    })
  }
  const fetchSkill = () => {
    getSkill().then(res => {
      setgetSkills(res.data)


    })
  }

  const handleDeleteSkill=(id)=>{
    deleteSkill(id).then(res=>{
      toast.warning('skill deleted')
     fetchSkill();

    }).catch(err => {
            const errors = err.response.data;
            const errorMessages = Object.values(errors).flat();
            const firstError = errorMessages[0];
            toast.error(firstError || 'An unexpected error occurred!');
    
          })
  }


  const handleDeleteExperience=(id)=>{
    deleteExperience(id).then(res=>{
      toast.warning('Experience deleted')
     fetchExperience();

    }).catch(err => {
            const errors = err.response.data;
            const errorMessages = Object.values(errors).flat();
            const firstError = errorMessages[0];
            toast.error(firstError || 'An unexpected error occurred!');
    
          })
  }


  const handleDeleteField=(id)=>{
    DeleteFields(id).then(res=>{
      toast.warning('Field deleted')
     fetchField();

    }).catch(err => {
            const errors = err.response.data;
            const errorMessages = Object.values(errors).flat();
            const firstError = errorMessages[0];
            toast.error(firstError || 'An unexpected error occurred!');
    
          })
  }

  const handleDeleteQualification=(id)=>{
    deleteQualificaiton(id).then(res=>{
      toast.warning('Qualification deleted')
     fetchQualification();

    }).catch(err => {
            const errors = err.response.data;
            const errorMessages = Object.values(errors).flat();
            const firstError = errorMessages[0];
            toast.error(firstError || 'An unexpected error occurred!');
    
          })
  }

  const handleFieldadd = (event) => {
    event.preventDefault();

    postFields(field).then(res => {
      setfield({ name: '' })
      fetchField()
      toast.success('Field added')

    })
  }

  const fetchField = () => {
    getFields().then(res => {
      setgetfield(res.data)


    })
  }
  useState(() => {


    fetchField();
    fetchSkill();
    fetchExperience();
    fetchQualification();
  }, [])

  const handleAddSkills = (event) => {
    event.preventDefault();
    addSkill(skills).then(res => {
      setSkills({ title: '' })
      fetchSkill();
      toast.success('Skill added')

    }).catch(err=>{
     toast.error(err.response.data.detail || 'error occured')
    })


  };

  const handleAddQualifications = (event) => {
    event.preventDefault();
    addQualification(qualifications).then(res => {
      setQualifications({ qualification: '' })
      fetchQualification();
      toast.success('Qualification added')

    })
  };

  const handleAddExperience = (event) => {
    event.preventDefault()
    addExperience(experience).then(res => {
      setExperience({ experience: '' })
      fetchExperience();
      toast.success('Experience added')

    })
  };




  return (
    <div className="p-5">
      <ToastContainer/>
      <div className="row p-5">
      
        <div className="col-lg-4 mb-4">
          <h5>Add Fields</h5>
          <div className="d-grid gap-3">
            <button
              className={`btn ${activeForm === "skills" ? "btn" : "btn"}`}
              onClick={() => setActiveForm("skills")}
            >
              Add Skills
            </button>
            <button
              className={`btn ${activeForm === "qualifications" ? "btn" : "btn"
                }`}
              onClick={() => setActiveForm("qualifications")}
            >
              Add Qualifications
            </button>
            <button
              className={`btn ${activeForm === "experience" ? "btn" : "btn"}`}
              onClick={() => setActiveForm("experience")}
            >
              Add Experience
            </button>

            <button
              className={`btn ${activeForm === "fields" ? "btn" : "btn"}`}
              onClick={() => setActiveForm("fields")}
            >
              Add Fields
            </button>
          </div>
        </div>



        {/* Forms for Adding Data */}
        <div className="col-lg-8 mb-4">
          {activeForm === "skills" && (
            <form action="" onSubmit={handleAddSkills}>
              <div className="border rounded p-4">
                <div className="mb-3">
                  <label htmlFor="inputField" className="form-label">
                    Skill Name
                  </label>
                  <input
                    type="text"
                    id="inputField"
                    className="form-control"
                    value={skills.title}

                    onChange={(e) =>
                      setSkills({
                        ...skills,
                        title: e.target.value,
                      })
                    }
                  />
                </div>
                <button className="btn " type="submit">
                  Add
                </button>
              </div>
            </form>
          )}

          {activeForm === "qualifications" && (
            <form action="" onSubmit={handleAddQualifications}>
              <div className="border rounded p-4">
                <div className="mb-3">
                  <label htmlFor="inputField" className="form-label">
                    Qualification
                  </label>
                  <input
                    type="text"
                    id="inputField"
                    className="form-control"
                    value={qualifications.qualification}
                    onChange={(e) =>
                      setQualifications({
                        ...qualifications,
                        qualification: e.target.value,
                      })
                    }
                  />
                </div>
                <button className="btn " type="submit">
                  Add
                </button>
              </div>
            </form>
          )}

          {activeForm === "experience" && (
            <form action="" onSubmit={handleAddExperience}>
              <div className="border rounded p-4">
                <div className="mb-3">
                  <label htmlFor="inputField" className="form-label">
                    Experience
                  </label>
                  <input
                    type="text"
                    id="inputField"
                    className="form-control"
                    value={experience.experience}
                    onChange={(e) =>
                      setExperience({
                        ...experience,
                        experience: e.target.value,
                      })
                    }
                  />
                </div>
                <button className="btn " type="submit">
                  Add
                </button>
              </div>
            </form>
          )}

          {activeForm === "fields" && (
            <form action="" onSubmit={handleFieldadd}>
              <div className="border rounded p-4">
                <div className="mb-3">
                  <label htmlFor="inputField" className="form-label">
                    Field name
                  </label>
                  <input
                    type="text"
                    id="inputField"
                    className="form-control"
                    value={field.name}

                    onChange={(e) =>
                      setfield({
                        ...field,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <button className="btn " type="submit">
                  Add
                </button>
              </div>
            </form>
          )}

        </div>
      </div>

      {/* Display Added Data in Tables */}
      <div className="row">
        <div className="col-lg-12">
          <h5>Added Data</h5>
          <table className="table table-bordered table-responsive">
            <thead>
              <tr>
                <th>Category</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Skills</td>
                <td>
                  {getSkills.map((item) => (<ul className="d-flex justify-content-between" key={item.id}>
                    <li > {item.title} </li>
                    <i className="fa-solid fa-trash-can" onClick={()=>handleDeleteSkill(item.id)}></i>
                    </ul>))}
                </td>
              
              </tr>
              <tr>
                <td>Qualifications</td>
                <td>
                  {qualificationGet.map((item) => (<ul className="d-flex justify-content-between" key={item.id}>
                     <li >{item.qualification}</li> 
                    <i className="fa-solid fa-trash-can" onClick={()=>handleDeleteQualification(item.id)}></i>
                     </ul>))}
                </td>
              </tr>
              <tr>
                <td>Experience</td>
                <td>
                  {experienceGet.map((item) => (<ul className="d-flex justify-content-between" key={item.id}>
                     <li >{item.experience}</li> 
                    <i className="fa-solid fa-trash-can" onClick={()=>handleDeleteExperience(item.id)}></i>
                     </ul>))}
                </td>
              </tr>

              <tr>
                <td>Fields</td>
                <td>
                  {getfield.map((item) =>(<ul className="d-flex justify-content-between" key={item.id}>
                     <li >{item.name}</li> 
                    <i className="fa-solid fa-trash-can" onClick={()=>handleDeleteField(item.id)}></i>
                     </ul>))}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AddRequirements;