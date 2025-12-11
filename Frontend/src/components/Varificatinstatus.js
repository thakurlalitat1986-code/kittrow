import React, { useState, useEffect } from "react";
import axios from "axios";

const Verificationstatus = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusData, setStatusData] = useState([]);
  const [message, setMessage] = useState(""); // To display the message

  const fetchVerificationStatus = async (userId) => {
    setLoading(true);
    setError(null); // Reset error state before making the API call

    try {
      // Use userId in the API request
      const response = await axios.get(
        `https://sofineer.com/kttoapi/api/status-applicant/${userId}`
      );
      setStatusData(response.data.data); // Save the data to state
      setMessage(response.data.message); // Save the message from the response
    } catch (err) {
      // Check for network or specific API errors
      if (err.response) {
        setError(
          `Error: ${err.response.data.message || "Failed to fetch data."}`
        );
      } else {
        setError("Network error. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId"); // Get logged-in user ID from localStorage

    if (userId) {
      fetchVerificationStatus(userId); // Fetch verification status using the user ID
    } else {
      setMessage("User is not logged in.");
    }
  }, []); // Fetch status data on component mount

  if (loading) {
    return <div>Loading...</div>; // You can replace this with a spinner or loading animation
  }

  if (error) {
    return <div style={{ color: "red" }}>{error}</div>; // Display error message
  }

  return (
    <div>
      {/* <p>{message}</p>  */}
      {/* Display the message from the response */}
      {statusData.length === 0 ? (
        <p>No verification status available.</p>
      ) : (
        <table className="table table-sm">
          <tbody>
            {statusData.map((item, index) => (
              <React.Fragment key={index}>
                <tr>
                  <td>
                    <strong>Step {index + 1}</strong>
                  </td>{" "}
                  {/* Dynamically add step number */}
                  <td>{item.step}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Review Result:</strong>
                  </td>
                  <td>{item.reviewResult}</td>
                </tr>
                {item.step === "IDENTITY" && (
                  <>
                    <tr>
                      <td>
                        <strong>Country:</strong>
                      </td>
                      <td>{item.country}</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>ID Doc Type:</strong>
                      </td>
                      <td>{item.idDocType}</td>
                    </tr>
                  </>
                )}
                <tr>
                  <td colSpan="2">
                    <hr />
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Verificationstatus;
