import React, { useState } from 'react'

function ShortlistedCanditate() {
  const [canditates, setcanditate] = useState([
    { id: 1, name: "John ", email: "john@gmail.com", phone: '725623434', place: 'knr', score: '30' },
    { id: 2, name: "Zara", email: "zara@gmail.com", phone: '7335383428', place: 'tvm', score: '30' },
  ]);
  return (
    <>
      <div className="container-fluid pt-4 px-4">
        <div className="bg-light text-center rounded p-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h3 className="mb-0 mt-3">Short Listed Canditates</h3>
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
                    <th scope="col">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {canditates.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.place}</td>
                      <td>{item.score}</td>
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

export default ShortlistedCanditate
