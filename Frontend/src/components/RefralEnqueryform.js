import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function RefralEnqueryform() {
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    setLoading(true); // Start loader

    // Simulating API request with setTimeout
    setTimeout(() => {
      setLoading(false); // Stop loader
      setSuccessMessage('Your message has been successfully sent!');
      setFormData({ email: '', message: '' }); // Reset form data

      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    }, 2000); // Simulate a 2-second delay
  };

  return (
    <div className="container cont-form">
      <h2>Get in touch with Kittrow</h2>
      <p>
        Please fill the form below to contact sales and accounting team,
        we'll get back to you as soon as possible.
      </p>
      <form onSubmit={handleSubmit}>
        {/* Email Field */}
        <div className="form-group Rfr-frm">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            required
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </div>
        {/* Message Field */}
        <div className="form-group Rfr-frm">
          <label htmlFor="message">Message</label>
          <textarea
            className="form-control"
            id="message"
            name="message"
            required
            placeholder="Your message"
            rows={5}
            value={formData.message}
            onChange={handleInputChange}
          />
        </div>
        {/* Submit Button */}
        <button type="submit" className="btn btn-primary btnrfr" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
      {/* Success Message */}
      {successMessage && (
        <div className="alert alert-success mt-3" role="alert">
          {successMessage}
        </div>
      )}
    </div>
  );
}

export default RefralEnqueryform;
