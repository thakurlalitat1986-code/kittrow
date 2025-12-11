import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css"; // Import Bootstrap Icons
import "./PopUpModal.css";

const UpdateEmail = () => {
  const [newEmail, setNewEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Check if the new email and confirmation email match
    if (newEmail !== confirmEmail) {
      setError("New email and confirmation email do not match.");
      return;
    }

    const data = {
      new_email: newEmail,
    };

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "https://sofineer.com/kttoapi/api/update-email",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess(response.data.message);

      // Hide success message after 30 seconds
      setTimeout(() => {
        setSuccess("");
      }, 3000); // 3 seconds
    } catch (error) {
      if (error.response) {
        setError(
          error.response.data.error ||
            error.response.data.message ||
            "An error occurred"
        );
      } else {
        setError("Network error");
      }
    }
  };

  return (
    <div className="container" id="new-pop-two">
      <div className="row justify-content-center">
        <div className="col-md-12 logfrm bg-dark rounded lrd">
          <div className="card logfrm bg-dark">
            <div className="card-body logfrm px-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3 row">
                  <label className="col-sm-4 txt-up col-form-label">
                    New Email
                  </label>
                  <div className="col-sm-8 p-0">
                    <input
                      type="email"
                      className="form-control-login upd"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="Enter new email"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3 row">
                  <label className="col-sm-4 txt-up col-form-label">
                    Confirm New Email
                  </label>
                  <div className="col-sm-8 p-0">
                    <input
                      type="email"
                      className="form-control-login upd"
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder="Confirm new email"
                      required
                    />
                  </div>
                </div>

                {error && <div className="alert alert-danger">{error}</div>}
                {success && (
                  <div className="alert alert-success">{success}</div>
                )}

                <div className="row d-flex">
                  <div className="col-md-6"></div>
                  <div className="col-md-6 p-0 ml-5">
                    <button
                      type="submit"
                      className="btn btn-primary bg-white text-black border-0 p-3 w-50 float-start me-0"
                    >
                      Update Email
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateEmail;
