import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ProfileUploadTimer.css";

const ProfileUploadTimer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    transactionId,
    userEmail,
    transaction_type,
    criptoname,
    currencyname,
    crypto_amount,
    converted_amount,
    wallet_address,
  } = location.state || {};

  const [bankInfoList, setBankInfoList] = useState([]); // State to hold bank info
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [isRunning, setIsRunning] = useState(true);
  const [file, setFile] = useState(null);
  const [isExpired, setIsExpired] = useState(false);
  const [isUploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Fetch bank info based on currencyname
    const fetchBankInfo = async () => {
      try {
        let currencyCode = currencyname;
        if (currencyname === "United States Dollar") {
          currencyCode = "USD";
        } else if (currencyname === "Euro") {
          currencyCode = "EUR";
        }

        const url = `https://sofineer.com/kttoapi/api/bank-info/${currencyCode}-currency`;
        const response = await axios.get(url);
        setBankInfoList(
          Array.isArray(response.data) ? response.data : [response.data]
        );
      } catch (error) {
        console.error("Error fetching bank info:", error);
      }
    };

    if (currencyname) {
      fetchBankInfo();
    }
  }, [currencyname]); // Dependency array ensures the effect runs whenever currencyname changes

  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(interval);
            setIsExpired(true);
            setTimeout(() => navigate("/"), 4000);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, navigate]);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select a file before submitting.");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("payment_prof", file);
    formData.append("id", transactionId);
    formData.append("status", 2);
    formData.append("email", userEmail);

    try {
      await axios.post(
        "https://sofineer.com/kttoapi/api/upload-payment-prof",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setSuccessMessage("File uploaded successfully!");
      setTimeout(() => {
        setSuccessMessage("");
        navigate("/success");
      }, 3000);
    } catch (err) {
      console.error(err);
      setErrorMessage("Failed to upload file.");
      setTimeout(() => {
        setErrorMessage("");
      }, 3000);
    } finally {
      setUploading(false);
      setFile(null);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${
      remainingSeconds < 10 ? "0" : ""
    }${remainingSeconds}`;
  };

  return (
    <div className="container" id="upload-timer-container">
      <div className="card profile-upload-card" id="vcrd">
        <div className="card-body text-center" id="contdowntm">
          <h5 className="card-title mb-4 ttlr">Transaction Proof Upload</h5>

          {/* Display transaction details in a list view */}
          {!isExpired && (
            <div className="transaction-details" id="transaction-details">
              <h6>Transaction Details</h6>
              <ul className="list-group">
                {transactionId && (
                  <li className="list-group-item">
                    <strong>Transaction ID :</strong> {transactionId}
                  </li>
                )}
                {transaction_type && (
                  <li className="list-group-item">
                    <strong>Transaction type :</strong> {transaction_type}
                  </li>
                )}
                {criptoname && (
                  <li className="list-group-item">
                    <strong>Crypto type :</strong> {criptoname}
                  </li>
                )}
                {currencyname && (
                  <li className="list-group-item">
                    <strong>Currency type :</strong> {currencyname}
                  </li>
                )}
                {crypto_amount && (
                  <li className="list-group-item">
                    <strong>Crypto Amount :</strong> {crypto_amount}
                  </li>
                )}
                {converted_amount && (
                  <li className="list-group-item">
                    <strong>Converted :</strong> {converted_amount}
                  </li>
                )}
                {userEmail && (
                  <li className="list-group-item">
                    <strong>Email :</strong> {userEmail}
                  </li>
                )}
                {wallet_address && (
                  <li className="list-group-item">
                    <strong>Wallet :</strong> {wallet_address}
                  </li>
                )}
              </ul>
              <hr></hr>
              <h5 className="card-title m-3 ttlr">Bank Details</h5>
              {/* Bank info display */}
              {bankInfoList.length > 0 ? (
                <ul className="list-group">
                  {bankInfoList.map((info, index) => (
                    <React.Fragment key={index}>
                      <li className="list-group-item">
                        <strong>Bank Name:</strong> {info.bank_name}
                      </li>
                      <li className="list-group-item">
                        <strong>BIC/Swift:</strong> {info.bic_swift}
                      </li>
                      <li className="list-group-item">
                        <strong>Reference Field:</strong> {info.reference_field}
                      </li>
                      <li className="list-group-item">
                        <strong>Supported Payments:</strong>{" "}
                        {info.supported_payments}
                      </li>
                      <li className="list-group-item">
                        <strong>Bank Address:</strong> {info.bank_address}
                      </li>
                      <li className="list-group-item">
                        <strong>Company Name:</strong> {info.company_name}
                      </li>
                      <li className="list-group-item">
                        <strong>Company Address:</strong> {info.company_address}
                      </li>
                      <li className="list-group-item">
                        <strong>Account Number:</strong> {info.account_number}
                      </li>
                    </React.Fragment>
                  ))}
                </ul>
              ) : (
                <p className="text-center">No bank information available.</p>
              )}
            </div>
          )}

          {/* Timer display */}
          {timeLeft > 0 && !isExpired ? (
            <div className="countdown-circle mt-5">
              <span className="countdown-text">{formatTime(timeLeft)}</span>
            </div>
          ) : (
            <p
              className="card-text text-center"
              style={{ fontSize: "2em", color: "red" }}
            >
              Time Expired! Try Again
            </p>
          )}

          {/* Upload section */}
          {!isExpired && (
            <>
              <p className="mt-4">
                Please upload your transaction proof image within 15 minutes.
              </p>

              <div className="mt-4">
                <label htmlFor="uploadProof" className="btn btn-primary">
                  Upload Proof (Image)
                </label>
                <input
                  id="uploadProof"
                  type="file"
                  className="d-none"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                {file && (
                  <div className="mt-3">
                    <p>File selected: {file.name}</p>
                  </div>
                )}
              </div>

              {file && (
                <div className="mt-4">
                  <button
                    className="btn btn-success"
                    onClick={handleSubmit}
                    disabled={isUploading}
                  >
                    {isUploading ? "Uploading..." : "Submit Proof"}
                  </button>
                </div>
              )}

              {successMessage && (
                <div className="mt-4 alert alert-success sccss">
                  <p>{successMessage}</p>
                </div>
              )}

              {errorMessage && (
                <div className="mt-4 alert alert-danger dngr">
                  <p>{errorMessage}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileUploadTimer;
