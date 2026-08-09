import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Report.css";

function Report() {

  const navigate = useNavigate();

  const report =
    JSON.parse(localStorage.getItem("evaluationReport")) || {};

  const handlePrint = () => {
    window.print();
  };

  return (

    <div className="report-page">

      <div className="report-card">

        <h1>📄 NeoLearn AI Report</h1>

        <p>
          AI Generated Learning Performance Report
        </p>

        <hr />

        <table>

          <tbody>

            <tr>

              <td>📖 Reading Score</td>

              <td>{report.reading}%</td>

            </tr>

            <tr>

              <td>✍ Writing Score</td>

              <td>{report.writing}%</td>

            </tr>

            <tr>

              <td>🎤 Speaking Score</td>

              <td>{report.speaking}%</td>

            </tr>

            <tr>

              <td>📝 Quiz Score</td>

              <td>{report.quiz}%</td>

            </tr>

            <tr>

              <td>🏆 Overall Percentage</td>

              <td>{report.overall}%</td>

            </tr>

            <tr>

              <td>🎯 Level</td>

              <td>{report.level}</td>

            </tr>

            <tr>

              <td>📅 Generated On</td>

              <td>{report.date}</td>

            </tr>

          </tbody>

        </table>

        <div className="recommendation">

          <h2>🤖 AI Recommendation</h2>

          <p>

            {report.recommendation}

          </p>

        </div>

        <div className="buttons">

          <button
            className="print-btn"
            onClick={handlePrint}
          >

            Print Report

          </button>

          <button
            className="next-btn"
            onClick={() => navigate("/ai-feedback")}
          >

            AI Feedback →

          </button>

        </div>

      </div>

    </div>

  );

}

export default Report;