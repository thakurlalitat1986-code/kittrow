import React, { useState } from "react";
import axios from "axios";

const RequestForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    description: "",
    wallet_id: "",
    attachment: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      setError("File size must not exceed 5MB.");
      setFormData((prevState) => ({ ...prevState, attachment: null }));
    } else {
      setError("");
      setFormData((prevState) => ({ ...prevState, attachment: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.attachment) {
      setError("Attachment is required and must be less than 5MB.");
      return;
    }

    const data = new FormData();
    data.append("email", formData.email);
    data.append("description", formData.description);
    data.append("wallet_id", formData.wallet_id);
    data.append("attachment", formData.attachment);

    try {
      setLoading(true);
      const response = await axios.post(
        "https://sofineer.com/kttoapi/api/RequestForm",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setSuccess("Request submitted successfully!");
      setTimeout(() => {
        setSuccess(null);
      }, 3000);
      setFormData({
        email: "",
        description: "",
        wallet_id: "",
        attachment: null,
      });
    } catch (err) {
      if (err.response && err.response.data.errors) {
        setError(Object.values(err.response.data.errors).join(", "));
      } else {
        setError("Failed to submit the request. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-md-8 py-5">
      <div className="sup-fm-partt">
        <h3 className="c-title">Submit a request</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">
              Email address <span className="redd">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">
              Description<span className="redd">*</span>
            </label>
            <textarea
              className="form-control"
              id="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              required
            />
            <p className="p-2">
              Please enter the details of your request. A member of our support
              staff will respond as soon as possible.
            </p>
          </div>
          <div className="form-group">
            <label htmlFor="wallet_id">Wallet ID</label>
            <input
              type="text"
              className="form-control"
              id="wallet_id"
              value={formData.wallet_id}
              onChange={handleChange}
              placeholder="Wallet ID"
            />
          </div>
          <div className="form-group">
            <label htmlFor="attachment">Attachment</label>
            <input
              type="file"
              className="form-control-file"
              id="attachment"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileChange}
              required
            />
          </div>
          {error && <p className="text-danger">{error}</p>}
          {success && <p className="text-success">{success}</p>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestForm;
