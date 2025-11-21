import axios from 'axios'



export const getUser = async () => {

  return axios.get("http://127.0.0.1:8000/user/");
};


export const TokenLogin = async (data) => {
  return axios.post("http://127.0.0.1:8000/token",data);
};

export const loggedUser = async () => {   
   const token=sessionStorage.getItem('token')
  return await axios.get(`http://127.0.0.1:8000/logged/user`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getRecruiters = async () => {   
  const token=sessionStorage.getItem('token')
 return await axios.get(`http://127.0.0.1:8000/recruiter/view`, {
   headers: {
     'Content-Type': 'application/json',
     Authorization:` Token ${token}`
   }, 
 });   
};



export const recuiteraction = async (data,id) => {   
  const token=sessionStorage.getItem('token')
 return await axios.put(`http://127.0.0.1:8000/recriter/actions/${id}/`, data,{
   headers: {
     'Content-Type': 'application/json',
     Authorization:` Token ${token}`
   }, 
 });   
};


export const recuiteractionReject = async (id) => {   
  const token=sessionStorage.getItem('token')
 return await axios.delete(`http://127.0.0.1:8000/recriter/actions/${id}/`,{
   headers: {
     'Content-Type': 'application/json',
     Authorization:` Token ${token}`
   }, 
 });   
};


export const getFeedback = async () => {   
  const token=sessionStorage.getItem('token')
 return await axios.get(`http://127.0.0.1:8000/feedback/`,{
   headers: {
     'Content-Type': 'application/json',
     Authorization:` Token ${token}`
   }, 
 });   
};



export const addMessageUrl = async (data,id) => {
    const token=sessionStorage.getItem('token')
    return await axios.post(`http://127.0.0.1:8000/message/${id}/`, data, {
      headers: {
        'Content-Type': 'application/json',
        Authorization:` Token ${token}`
      }, 
    });   
};

export const getMessageUrl = async (id) => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/message/${id}/`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const addFeedbackUrl = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/feedback/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const loggedRecruiter = async () => {   
  const token=sessionStorage.getItem('token')
 return await axios.get(`http://127.0.0.1:8000/logged/recruiter`, {
   headers: {
     'Content-Type': 'application/json',
     Authorization:` Token ${token}`
   }, 
 });   
};


export const addSkill = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/skills/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getSkill = async () => {
  const token=sessionStorage.getItem('token')
  return await axios.get(`http://127.0.0.1:8000/skills/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


export const deleteSkill = async (id) => {
  const token=sessionStorage.getItem('token')
  return await axios.delete(`http://127.0.0.1:8000/skills/${id}/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


export const addExperience = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/experience/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};

export const deleteExperience = async (id) => {
  const token=sessionStorage.getItem('token')
  return await axios.delete(`http://127.0.0.1:8000/experience/${id}/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getExperience = async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/experience/`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const addQualification = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/qualification/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const deleteQualificaiton = async (id) => {
  const token=sessionStorage.getItem('token')
  return await axios.delete(`http://127.0.0.1:8000/qualification/${id}/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};





export const getQualification = async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/qualification/`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const jobRoleAdd = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/jobrole/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const jobRoleGet = async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/jobrole/`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const Adduser = async (data) => {

  return await axios.post(`http://127.0.0.1:8000/user/`,data);   
};


export const recruiterAdd = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/recruiter/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};

// upload/resume

export const uploadResume = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/upload/resume/`,data, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization:` Token ${token}`
    }, 
  });   
};

export const Textextract = async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/textextract`,data, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getResult= async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/user/result`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getJobrole= async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/jobrole/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getShortlisted= async (id) => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/candidate/shortlisted/${id}`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};

export const addCoverletter = async (data,id) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/user/${id}/select`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const getNotification= async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/user/notification`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};

export const getFields= async () => {
  const token=sessionStorage.getItem('token')

  return await axios.get(`http://127.0.0.1:8000/fields/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


export const postFields= async (data) => {
  const token=sessionStorage.getItem('token')

  return await axios.post(`http://127.0.0.1:8000/fields/`,data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization:` Token ${token}`
    }, 
  });   
};


export const DeleteFields= async (id) => {
  const token=sessionStorage.getItem('token')

  return await axios.delete(`http://127.0.0.1:8000/fields/${id}/`, {
    headers: {
      Authorization:` Token ${token}`
    }, 
  });   
};


