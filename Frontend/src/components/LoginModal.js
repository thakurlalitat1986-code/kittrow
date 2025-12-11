import React, { useState } from "react";
import Modal from "react-modal";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PopUpModal.css";
import "./Allcommon.css";

const LoginModal = ({
  isOpen,
  onRequestClose,
  setAuth,
  setRole,
  onForgotPassword,
  onSignupClick,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        "https://sofineer.com/kttoapi/api/login",
        {
          email,
          password,
        }
      );

      const { token, user } = response.data;

      // Set the token and role in state
      setAuth(token);
      setRole(user.role);

      // Store token and role in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.id); // Store the logged-in user's ID

      // Show success message
      setSuccess("Logged in successfully!");

      // Clear the input fields
      setEmail("");
      setPassword("");

      // Delay navigation to allow the success message to be visible
      setTimeout(() => {
        setSuccess(""); // Clear success message after a delay
        navigate("dashboard"); // Navigate to dashboard
        onRequestClose(); // Close the modal
      }, 2000); // Adjust the timeout as needed
    } catch (error) {
      setError("Invalid email or password. Please try again.");
      console.error("Login failed", error);

      // Clear the error message after a delay
      setTimeout(() => {
        setError("");
      }, 3000); // Error message will disappear after 3 seconds
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="modal-dialog-centered"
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
                <div className="log-in-box">
                  <h2>Login to your account</h2>
                  {/* Display Error Alert */}
                  {error && (
                    <div className="alert alert-danger text-center">
                      {error}
                    </div>
                  )}

                  {/* Display Success Alert */}
                  {success && (
                    <div className="alert alert-success text-center">
                      {success}
                    </div>
                  )}
                  <form onSubmit={handleSubmit} method="post">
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
                      <button
                        type="button"
                        onClick={onForgotPassword}
                        className="btn btn-link"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <div className="d-md-block">
                      <button className="btn-lg btn-full btn-log" type="submit">
                        Login
                      </button>
                    </div>

                    <h5 className="spt-txt">
                      New to Kittrow?
                      <button
                        type="button"
                        onClick={onSignupClick}
                        className="btn btn-link"
                      >
                        Sign up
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

export default LoginModal;
