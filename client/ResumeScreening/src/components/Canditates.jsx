import React, { useEffect, useState } from 'react'
import { getUser } from '../api/allApi';

function Canditates() {

  useEffect(() => {
    fetchUser();
  }, [])

  const [canditates, setcanditate] = useState([]);

  const fetchUser = () => {
    getUser().then((res) => {
      const filteredData = res.data.filter(item => item.is_superuser === false && item.recruiter === false);
      setcanditate(filteredData)

    });
  };

  return (
    <>
      <div className="container-fluid pt-4 px-4">
        <div className="bg-light text-center rounded p-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h3 className="mb-0 mt-3">All Canditates</h3>
          </div>
          <div>
            <div className="table-responsive">
              <table className="table text-start align-middle table-bordered table-hover mb-0">
                <thead>
                  <tr className="text-white">
                    <th scope="col">SI No.</th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>

                    <th scope="col">Phone</th>
                    <th scope="col">Place</th>
                   
                  </tr>
                </thead>

                <tbody>

                  {canditates.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.username}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.place}</td>
                    
                    </tr>
                  ))}


                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Canditates
