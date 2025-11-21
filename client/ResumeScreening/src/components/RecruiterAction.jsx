import React, { useEffect, useState } from 'react'
import { getRecruiters, recuiteraction, recuiteractionReject } from '../api/allApi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function RecruiterAction() {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchRecruiter();
  }, [])

  const fetchRecruiter = () => {
    getRecruiters().then(res => {
      const filtered = res.data.filter((item) => item.status === false)
      setData(filtered)
    })
  }


  const RecruiterAccept = (id) => {
    recuiteraction({ status: '1' }, id).then(res => {
      fetchRecruiter()
      toast.success('recruiter accepted')
    })
  }


  const RecruiterReject = (id) => {
    recuiteractionReject(id).then(res => {
      fetchRecruiter()
      toast.warning('recruiter rejected')
    })
  }

  return (
    <>
      <div className="container-fluid pt-4 px-4">
        <div className="bg-light text-center rounded p-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h3 className="mb-0 mt-3"> Recruiters Action</h3>
          </div>
          <div>
            <div className="table-responsive">
              <table className="table text-start align-middle table-bordered table-hover mb-0">
                <thead>
                  <tr className="text-white">
                    <th scope="col">SI No.</th>
                    <th scope="col">User</th>
                    <th scope="col">Company</th>

                    <th scope="col">place</th>
                    <th scope="col" className="text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? 
                    (data.map((i, index) => (
                      <tr key={i.id}>
                        <td>{index + 1}</td>
                        <td>{i.user.username}</td>
                        <td>{i.company_name}</td>
                        <td>{i.place}</td>
                        <td className="d-flex justify-content-around">
                          <button className="btn " onClick={() => RecruiterAccept(i.id)}>Accept</button>
                          <button className="btn " onClick={() => RecruiterReject(i.id)}>Reject</button>
                        </td>
                      </tr>
                    )))
                  : <h6 className='ms-3 mt-3'>no pending requests</h6>}

                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default RecruiterAction
