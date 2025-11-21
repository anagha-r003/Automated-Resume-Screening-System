import React, { useState } from 'react';
import { addFeedbackUrl } from '../api/allApi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AddFeedback() {
  const [rating, setRating] = useState(3);
  const [feedback, setFeedback] = useState({ feedback: '' })

  const handleRatingChange = (e) => {
    setRating(parseInt(e.target.value, 10));
  };

  const hanldeSubmit = (event) => {
    event.preventDefault()
    const data = {
      feedback: feedback.feedback, rating: rating
    }
    addFeedbackUrl(data).then(res => {
      setFeedback({ feedback: '' })
      toast.success('feedback submitted')
      setRating(3)
    }).catch(err => {
      toast.error('error occured')
    })
  }

  return (
    <>
      <div className="mx-0 mx-sm-auto mt-5 py-5 px-5">
        <div className="card mt-5">
          <div className="modal-body">
            <div className="text-center">
              <i className="far fa-file-alt fa-4x mb-3 text-primary"></i>
              <p>
                <strong>Your opinion matters</strong>
              </p>
              <p>
                Have some ideas how to improve our service?
                <strong> Give us your feedback.</strong>
              </p>
            </div>
            <hr />
            <form className="px-4 row flex-column" action="" onSubmit={hanldeSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <p className="text-center">
                    <strong>Your rating:</strong>
                  </p>
                </div>

                <div className="rating col-md-6 mb-2">

                  <input
                    type="radio"
                    id='star5'
                    name="rate"
                    value='5'
                    checked={rating === 5}
                    onChange={handleRatingChange}
                  />
                  <label htmlFor='star5' title='5star'>
                    ★
                  </label>

                  <input
                    type="radio"
                    id='star4'
                    name="rate"
                    value='4'
                    checked={rating === 4}
                    onChange={handleRatingChange}
                  />
                  <label htmlFor='star4' title='4star'>
                    ★
                  </label>


                  <input
                    type="radio"
                    id='star3'
                    name="rate"
                    value='3'
                    checked={rating === 3}
                    onChange={handleRatingChange}
                  />
                  <label htmlFor='star3' title='3star'>
                    ★
                  </label>


                  <input
                    type="radio"
                    id='star2'
                    name="rate"
                    value='2'
                    checked={rating === 2}
                    onChange={handleRatingChange}
                  />
                  <label htmlFor='star2' title='2star'>
                    ★
                  </label>


                  <input
                    type="radio"
                    id='star1'
                    name="rate"
                    value='1'
                    checked={rating === 1}
                    onChange={handleRatingChange}
                  />
                  <label htmlFor='star1' title='1star'>
                    ★
                  </label>

                </div>
              </div>

              <div data-mdb-input-init className="form-outline mb-4">
                <textarea
                  className="form-control"
                  id="form4Example3"
                  rows="4"
                  value={feedback.feedback}
                  onChange={(e) =>
                    setFeedback({
                      ...feedback,
                      feedback: e.target.value,
                    })
                  }
                  required
                ></textarea>
                <label className="form-label" htmlFor="form4Example3">
                  Your feedback
                </label>
              </div>
              <button
                type="submit"
                data-mdb-button-init
                data-mdb-ripple-init
                className="btn "
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer />

    </>
  );
}

export default AddFeedback;
