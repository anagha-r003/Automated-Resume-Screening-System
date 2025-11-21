import React, { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./ResultStyle.css";
import { getResult } from "../api/allApi";
ChartJS.register(ArcElement, Tooltip, Legend);

function Result() {
  const [result, setresult] = useState([])
  const [loading, setloading] = useState(false)


  useEffect(() => {
    const fetchResult = () => {
      setloading(true)
      getResult().then(res => {
        setresult(res.data)
        setloading(false)
      })
    }
    fetchResult()

  }, []);


  const chartData = {
    labels: ["Score", "Remaining"],
    datasets: [
      {
        data: [result.score, 100 - result.score],
        backgroundColor: ["#f7bb97", "#E0E0E0"],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        display: false,
        position: "bottom",
      },
    },
    maintainAspectRatio: false,
  };

  if (loading) {
    return (<>
      <h1>loading</h1>
    </>)
  }
  else {



    return (
      <>
        <nav className="navbar" style={{ backgroundColor: "#4A014D" }}>
          <div className="container-fluid d-flex justify-content-between">
            <a className="navbar-brand text-white" href="/canditate-profile">
              Resume Screening
            </a>
            <a className="navbar-brand text-white me-5" href="/canditate-profile">
              Back
            </a>
          </div>
        </nav>

        <div className="results-summary-container" style={{ minHeight: "100vh" }}>
          <div className="results-summary-container__result">
            <div className="row p-5 result-row">
              <h1
                className="text-white main-heading"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: "bold",
                  fontSize: "2.5rem",
                  letterSpacing: "1px",
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "3rem",
                    color: "#FFD700",
                  }}
                  className="me-3"
                >
                  Welcome
                </span>
                {result.user?.username}...
              </h1>

              <div className="col-md-4">
                <h3 className="heading3">
                  Name:<span className="text-white">{result.user?.username}</span>
                </h3>
                <h3 className="heading3">
                  Email:
                  <span className="text-white">
                    {result.user?.email}
                  </span>
                </h3>
                <h3 className="heading3">
                  Phone:
                  <span className="text-white">
                    {result.user?.phone}
                  </span>
                </h3>

                <h3 className="heading3">
                  Job Role:<span className="text-white ms-3">{result.predicted_role?.job_role} </span>
                </h3>

              </div>
              <div className="col-md-3 result-info">
                <div className="heading-secondary">Your Result</div>
                <div className="result-box">
                  <div className="heading-primary">{result.score}</div>
                  <p className="result">of 100</p>
                </div>
                <div className="result-text-box">
                  <p className="paragraph">Smart Screening, Faster Hiring!</p>
                </div>
              </div>
              <div className="col-md-5 result-chart ">
                <div style={{ width: "250px", height: "250px" }}>
                  <h4 className="text-center mb-3 text-white ">
                    Performance Overview
                  </h4>
                  <Doughnut data={chartData} options={chartOptions} />
                </div>
              </div>
            </div>
          </div>

          <div className="row skills-row">
            <div className="col-md-6 skills-col">
              <h2 className="mt-3">Current skills</h2>
              <div className="skills">
                <ul>

                  {result?.current_skill?.length > 0 ? (
                    result.current_skill.map((skill, index) => (
                      <li key={index}>{skill.title}</li>
                    ))
                  ) : (
                    <li>No skills available</li>
                  )}

                </ul>
              </div>
            </div>
            <div className="col-md-6 skills-col2">
              <h2 className="mt-3">Missing skills</h2>
              <div className="skills">
                <ul>
                  {result?.missing_skill?.length > 0 ? (
                    result.missing_skill.map((skill, index) => (
                      <li key={index}>{skill.title}</li>
                    ))
                  ) : (
                    <li>No skills available</li>
                  )}
                </ul>
              </div>
            </div>
          </div>

          <div className="row skills-row">
            <div className="col-md-6 skills-col">
              <h2 className="mt-3">Current Fields</h2>
              <div className="skills">
                <ul>
                  {result?.current_field?.length > 0 ? (
                    result.current_field.map((field, index) => (
                      <li key={index}>{field.name}</li>
                    ))
                  ) : (
                    <li>No Fields available</li>
                  )}
                </ul>
              </div>
            </div>
            <div className="col-md-6 skills-col2">
              <h2 className="mt-3">Missing Fields</h2>
              <div className="skills">
                <ul>
                  {result?.missing_field?.length > 0 ? (
                    result.missing_field.map((field, index) => (
                      <li key={index}>{field.name}</li>
                    ))
                  ) : (
                    <li>No Fields available</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <footer className="footer">
          © {new Date().getFullYear()} Resume Screening. All rights reserved.
        </footer>
      </>
    );
  }
}

export default Result;