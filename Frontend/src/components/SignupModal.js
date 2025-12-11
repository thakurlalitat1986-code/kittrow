import React, { useState } from "react";
import Modal from "react-modal";
import axios from "axios";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PopUpModal.css";

const SignupModal = ({ isOpen, onRequestClose, onLoginClick }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // New state for confirm password
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    // Check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setTimeout(() => {
        setError("");
      }, 3000);
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        "https://sofineer.com/kttoapi/api/register",
        {
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setMessage("Registration successful! Please log in.");
      setTimeout(() => {
        setMessage("");
        onRequestClose(); // Close the modal after 3 seconds
      }, 3000);

      // Clear the form fields
      setEmail("");
      setPassword("");
      setConfirmPassword(""); // Clear the confirm password field
    } catch (error) {
      const response = error.response;

      if (response && response.status === 400) {
        const errors = response.data;
        if (errors.email) {
          setError(errors.email[0]); // Display the specific email error
        } else {
          setError(
            "Registration failed. Please check your inputs and try again."
          );
        }
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }
      setTimeout(() => setError(""), 3000); // Hide the error message after 3 seconds
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="modal-card"
    >
      <div className="log-wrap">
        <div className="container">
          <div className="clse-btn">
            <button
              type="button"
              onClick={onRequestClose}
              className="close"
              aria-label="Close"
              style={{ marginLeft: "auto" }}
            >
              <span>×</span>
            </button>
          </div>
          <br></br>
          <div className="log-bg">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="lg-pt">
                  <img src="/kittrow/images/buy-c.png" alt="Logo" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="log-in-box snup">
                  {/* Display Error Alert */}
                  {error && (
                    <div className="alert alert-danger text-center">
                      {error}
                    </div>
                  )}
                  {/* Display Success Alert */}
                  {message && (
                    <div className="alert alert-success text-center">
                      {message}
                    </div>
                  )}
                  <h2>Signup now!</h2>
                  <form onSubmit={handleSignup}>
                    <div className="mb-3">
                      <input
                        className="form-control form-control-lg"
                        type="text"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        className="form-control form-control-lg"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        className="form-control form-control-lg"
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="exampleCheck1"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="exampleCheck1"
                        >
                          I've read and agree to the Kittrow{" "}
                          <Link to="/terms">Terms of Use</Link>
                          <Link to="/privacy">Privacy Policy</Link>
                        </label>
                      </div>
                    </div>
                    <div className="d-md-block">
                      <button
                        id="btns-frm yu"
                        type="submit"
                        className="btn-lg btn-full btn-log"
                        disabled={loading}
                      >
                        {loading ? "Signing up..." : "Signup"}
                      </button>
                    </div>
                    <h5 className="spt-txt">
                      Already registered?
                      <button className="btn btn-link" onClick={onLoginClick}>
                        Log in
                      </button>
                    </h5>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SignupModal;
