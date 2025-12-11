import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BankInfoCard = () => {
  const [formData, setFormData] = useState({
    bank_name: '',
    account_number: '',
    bic_swift: '',
    bank_address: '',
    supported_payments: '',
    company_name: '',
    company_address: '',
    reference_field: '',
    user_id: ''  // Add user_id in the state
  });
  const [message, setMessage] = useState('');  // To show success/error messages

  useEffect(() => {
    // Get logged-in user ID from localStorage
    const userId = localStorage.getItem('userId');

    if (userId) {
      setFormData((prevState) => ({
        ...prevState,
        user_id: userId  // Set the userId to formData state
      }));
    } else {
      // Handle case where no user is logged in
      setMessage('User is not logged in.');
    }

    // Fetch the existing bank info when the component mounts
    const fetchBankInfo = async () => {
      try {
        const response = await axios.get(`https://sofineer.com/kttoapi/api/bank-info/show/${userId}`);
        if (response.data) {
          setFormData((prevState) => ({
            ...prevState,
            ...response.data  // Set form fields with existing data
          }));
        }
      } catch (error) {
        console.error('Error fetching bank info:', error);
        setMessage('');
      }
    };
    fetchBankInfo();
  }, []);  // Empty dependency array to only run on mount

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // POST request to create or update the bank info
      const response = await axios.post('https://sofineer.com/kttoapi/api/bank-info', formData);

      // Show success message
      setMessage('Bank information saved successfully!');
      
      // Hide message after 3 seconds
      setTimeout(() => {
        setMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error submitting form data:', error);
      if (error.response) {
        // If the error is from the server
        setMessage(`Error: ${error.response.data.message || error.response.statusText}`);
      } else if (error.request) {
        // If the request was made but no response was received
        setMessage('Error: No response from server.');
      } else {
        // Something else went wrong
        setMessage('Error submitting form data.');
      }

      // Hide message after 3 seconds
      setTimeout(() => {
        setMessage('');
      }, 3000);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          {message && (
            <div className="mt-3 alert alert-info">
              {message}
            </div>
          )}
          <h5 className="card-title text-justify">
            Bank Information
          </h5>
          <div className="card mt-2">
            <div className="card-body">
              <form onSubmit={handleSubmit} className="abcd" style={{ textAlign: 'start' }}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="bankName" className="form-label">Bank Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="bank_name"
                      name="bank_name"
                      placeholder="Bank Name"
                      value={formData.bank_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="accountNumber" className="form-label">Bank Account Number</label>
                    <input
                      type="text"
                      className="form-control"
                      id="account_number"
                      name="account_number"
                      placeholder="Bank Account Number"
                      value={formData.account_number}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="bicSwift" className="form-label">BIC/Swift</label>
                    <input
                      type="text"
                      className="form-control"
                      id="bic_swift"
                      name="bic_swift"
                      placeholder="BIC/Swift"
                      value={formData.bic_swift}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="bankAddress" className="form-label">Bank Address</label>
                    <input
                      type="text"
                      className="form-control"
                      id="bank_address"
                      name="bank_address"
                      placeholder="Bank Address"
                      value={formData.bank_address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="supportedPayments" className="form-label">Supported Payments</label>
                    <input
                      type="text"
                      className="form-control"
                      id="supported_payments"
                      name="supported_payments"
                      placeholder="Supported Payments"
                      value={formData.supported_payments}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="companyName" className="form-label">Company Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="company_name"
                      name="company_name"
                      placeholder="Company Name"
                      value={formData.company_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="companyAddress" className="form-label">Company Address</label>
                    <input
                      type="text"
                      className="form-control"
                      id="company_address"
                      name="company_address"
                      placeholder="Company Address"
                      value={formData.company_address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="referenceField" className="form-label">Reference Field</label>
                    <input
                      type="text"
                      className="form-control"
                      id="reference_field"
                      name="reference_field"
                      value={formData.reference_field}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary w-30">
                  Save/Update
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankInfoCard;
