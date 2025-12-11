import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
const BASE_URL = "https://sofineer.com/kttoapi/api/bank-info";

const UserBankUpdate = ({ bank }) => {
  const [formData, setFormData] = useState({
    bank_name: "",
    account_number: "",
    bic_swift: "",
    bank_address: "",
    supported_payments: "",
    company_name: "",
    company_address: "",
    reference_field: "",
    user_id: "",
  });

  const [message, setMessage] = useState("");

  // Populate form fields when the bank data is passed as a prop
  useEffect(() => {
    if (bank) {
      setFormData({
        bank_name: bank.bank_name,
        account_number: bank.account_number,
        bic_swift: bank.bic_swift,
        bank_address: bank.bank_address,
        supported_payments: bank.supported_payments,
        company_name: bank.company_name,
        company_address: bank.company_address,
        reference_field: bank.reference_field,
        user_id: bank.user_id,
      });
    }
  }, [bank]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${BASE_URL}/${formData.user_id}`, formData);
      setMessage("Bank information updated successfully!");
    } catch (error) {
      console.error("Error updating bank information:", error);
      setMessage("Error updating bank information.");
    }
  };

  return (
    <div className="container mt-4">
      {message && <div className="alert alert-info">{message}</div>}
      <h5 className="mb-3">Update Bank Information</h5>
      <form className='abcd' onSubmit={handleSubmit}>
        <div className="row">
          {/* Bank Name */}
          <div className="col-md-6 mb-3">
            <label htmlFor="bank_name" className="form-label">Bank Name</label>
            <input
              type="text"
              className="form-control"
              id="bank_name"
              name="bank_name"
              value={formData.bank_name}
              onChange={handleChange}
            />
          </div>

          {/* Account Number */}
          <div className="col-md-6 mb-3">
            <label htmlFor="account_number" className="form-label">Account Number</label>
            <input
              type="text"
              className="form-control"
              id="account_number"
              name="account_number"
              value={formData.account_number}
              onChange={handleChange}
            />
          </div>

          {/* BIC/SWIFT */}
          <div className="col-md-6 mb-3">
            <label htmlFor="bic_swift" className="form-label">BIC/SWIFT</label>
            <input
              type="text"
              className="form-control"
              id="bic_swift"
              name="bic_swift"
              value={formData.bic_swift}
              onChange={handleChange}
            />
          </div>

          {/* Bank Address */}
          <div className="col-md-6 mb-3">
            <label htmlFor="bank_address" className="form-label">Bank Address</label>
            <input
              type="text"
              className="form-control"
              id="bank_address"
              name="bank_address"
              value={formData.bank_address}
              onChange={handleChange}
            />
          </div>

          {/* Supported Payments */}
          <div className="col-md-6 mb-3">
            <label htmlFor="supported_payments" className="form-label">Supported Payments</label>
            <input
              type="text"
              className="form-control"
              id="supported_payments"
              name="supported_payments"
              value={formData.supported_payments}
              onChange={handleChange}
            />
          </div>

          {/* Company Name */}
          <div className="col-md-6 mb-3">
            <label htmlFor="company_name" className="form-label">Company Name</label>
            <input
              type="text"
              className="form-control"
              id="company_name"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
            />
          </div>

          {/* Company Address */}
          <div className="col-md-6 mb-3">
            <label htmlFor="company_address" className="form-label">Company Address</label>
            <input
              type="text"
              className="form-control"
              id="company_address"
              name="company_address"
              value={formData.company_address}
              onChange={handleChange}
            />
          </div>

          {/* Reference Field */}
          <div className="col-md-6 mb-3">
            <label htmlFor="reference_field" className="form-label">Reference Field</label>
            <input
              type="text"
              className="form-control"
              id="reference_field"
              name="reference_field"
              value={formData.reference_field}
              onChange={handleChange}
            />
          </div>

          {/* Hidden User ID */}
          <div className="col-md-6 mb-3">
            <input
              type="hidden"
              name="user_id"
              value={formData.user_id}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary">Update</button>
      </form>
    </div>
  );
};

export default UserBankUpdate;
