import React, { useEffect, useState } from "react";
import axios from "axios";

const StoreNewBank = ({ currency }) => {
  const [formDataBank1, setFormDataBank1] = useState({
    id: "",
    bank_name: "",
    bic_swift: "",
    reference_field: "",
    supported_payments: "",
    bank_address: "",
    company_name: "",
    company_address: "",
    account_number: "",
    currency: currency || "0",
    status: 0,
  });

  const [formDataBank2, setFormDataBank2] = useState({
    id: "",
    bank_name: "",
    bic_swift: "",
    reference_field: "",
    supported_payments: "",
    bank_address: "",
    company_name: "",
    company_address: "",
    account_number: "",
    currency: currency || "0",
    status: 0,
  });

  // Success message state
  const [successMessageBank1, setSuccessMessageBank1] = useState("");
  const [successMessageBank2, setSuccessMessageBank2] = useState("");

  useEffect(() => {
    const fetchBankInfo = async () => {
      try {
        let endpoint = "";
        if (currency === "USD") {
          endpoint = "https://sofineer.com/kttoapi/api/adminbank-Usdcurrency";
        } else if (currency === "EUR") {
          endpoint = "https://sofineer.com/kttoapi/api/adminbank-Eurocurrency";
        }

        const response = await axios.get(endpoint);
        const data = Array.isArray(response.data) ? response.data : [response.data];

        if (data.length > 0) {
          setFormDataBank1((prevState) => ({
            ...prevState,
            ...data[0],
          }));
        }
        if (data.length > 1) {
          setFormDataBank2((prevState) => ({
            ...prevState,
            ...data[1],
          }));
        }
      } catch (error) {
        console.error("Error fetching bank info:", error);
      }
    };

    fetchBankInfo();
  }, [currency]);

  const handleSubmitBank1 = async (e) => {
    e.preventDefault();
    try {
      const url = formDataBank1.id
        ? `https://sofineer.com/kttoapi/api/adminbank-info/${formDataBank1.id}`
        : "https://sofineer.com/kttoapi/api/adminbank-info";
      const method = formDataBank1.id ? "put" : "post";
      const response = await axios[method](url, formDataBank1);
      setSuccessMessageBank1("Bank 1 information store successfully!");
      setTimeout(() => {
        setSuccessMessageBank1(null);
    }, 3000);
    } catch (error) {
      console.error("Error saving/updating Bank 1 info:", error);
    }
  };

  const handleSubmitBank2 = async (e) => {
    e.preventDefault();
    try {
      const url = formDataBank2.id
        ? `https://sofineer.com/kttoapi/api/adminbank-info/${formDataBank2.id}`
        : "https://sofineer.com/kttoapi/api/adminbank-info";
      const method = formDataBank2.id ? "put" : "post";
      const response = await axios[method](url, formDataBank2);
      setSuccessMessageBank2("Bank 2 information store successfully!");
      setTimeout(() => {
        setSuccessMessageBank2(null);
    }, 3000);
    } catch (error) {
      console.error("Error saving/updating Bank 2 info:", error);
    }
  };

  const handleInputChangeBank1 = (e) => {
    const { name, value } = e.target;
    setFormDataBank1({
      ...formDataBank1,
      [name]: value,
    });
  };

  const handleInputChangeBank2 = (e) => {
    const { name, value } = e.target;
    setFormDataBank2({
      ...formDataBank2,
      [name]: value,
    });
  };

  const handleStatusChangeBank1 = (e) => {
    const updatedStatus = e.target.checked ? 1 : 0;
    setFormDataBank1({
      ...formDataBank1,
      status: updatedStatus,
    });
  };

  const handleStatusChangeBank2 = (e) => {
    const updatedStatus = e.target.checked ? 1 : 0;
    setFormDataBank2({
      ...formDataBank2,
      status: updatedStatus,
    });
  };

  return (
    <div className="card mt-2">
      <div className="card-body">
        {/* Success Message for Bank 1 */}
        {successMessageBank1 && (
          <div className="alert alert-success mt-3" role="alert">
            {successMessageBank1}
          </div>
        )}

        {/* Form for Bank 1 */}
        <form onSubmit={handleSubmitBank1} style={{ textAlign: "start" }}>
          <div className="mb-3">
            <label htmlFor="Activate_1" className="form-label Activate">
              Activate
            </label>
            <input
              type="checkbox"
              id="status_1"
              name="status"
              checked={formDataBank1.status == 1}
              onChange={handleStatusChangeBank1}
              className="form-check-input Activate_1n"
            />
          </div>

          {/* Bank Name */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="bank_name_1" className="form-label">
                Bank Name
              </label>
              <input
                type="text"
                className="form-control"
                id="bank_name_1"
                name="bank_name"
                placeholder="Bank Name"
                value={formDataBank1.bank_name}
                onChange={handleInputChangeBank1}
                required
              />
            </div>

            {/* Bank Account Number */}
            <div className="col-md-6 mb-3">
              <label htmlFor="account_number_1" className="form-label">
                Bank Account Number
              </label>
              <div className="input-group">
                <span className="input-group-text">
                  {formDataBank1.currency}
                </span>
                <input
                  type="text"
                  className="form-control"
                  id="account_number_1"
                  name="account_number"
                  placeholder="Bank Account Number"
                  value={formDataBank1.account_number}
                  onChange={handleInputChangeBank1}
                  required
                />
              </div>
            </div>
          </div>

          {/* BIC/Swift */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="bic_swift_1" className="form-label">
                BIC/Swift
              </label>
              <input
                type="text"
                className="form-control"
                id="bic_swift_1"
                name="bic_swift"
                placeholder="BIC/Swift"
                value={formDataBank1.bic_swift}
                onChange={handleInputChangeBank1}
                required
              />
            </div>

            {/* Bank Address */}
            <div className="col-md-6 mb-3">
              <label htmlFor="bank_address_1" className="form-label">
                Bank Address
              </label>
              <input
                type="text"
                className="form-control"
                id="bank_address_1"
                name="bank_address"
                placeholder="Bank Address"
                value={formDataBank1.bank_address}
                onChange={handleInputChangeBank1}
                required
              />
            </div>
          </div>

          {/* Supported Payments */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="supported_payments_1" className="form-label">
                Supported Payments
              </label>
              <input
                type="text"
                className="form-control"
                id="supported_payments_1"
                name="supported_payments"
                placeholder="Supported Payments"
                value={formDataBank1.supported_payments}
                onChange={handleInputChangeBank1}
                required
              />
            </div>

            {/* Company Name */}
            <div className="col-md-6 mb-3">
              <label htmlFor="company_name_1" className="form-label">
                Company Name
              </label>
              <input
                type="text"
                className="form-control"
                id="company_name_1"
                name="company_name"
                placeholder="Company Name"
                value={formDataBank1.company_name}
                onChange={handleInputChangeBank1}
                required
              />
            </div>
          </div>

          {/* Company Address */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="company_address_1" className="form-label">
                Company Address
              </label>
              <input
                type="text"
                className="form-control"
                id="company_address_1"
                name="company_address"
                placeholder="Company Address"
                value={formDataBank1.company_address}
                onChange={handleInputChangeBank1}
                required
              />
            </div>

            {/* Reference Field */}
            <div className="col-md-6 mb-3">
              <label htmlFor="reference_field_1" className="form-label">
                Reference Field
              </label>
              <input
                type="text"
                className="form-control"
                id="reference_field_1"
                name="reference_field"
                placeholder="Reference Field"
                value={formDataBank1.reference_field}
                onChange={handleInputChangeBank1}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-30">
            Save/Update
          </button>
        </form>

        <hr />

        {/* Success Message for Bank 2 */}
        {successMessageBank2 && (
          <div className="alert alert-success mt-3" role="alert">
            {successMessageBank2}
          </div>
        )}

        {/* Form for Bank 2 */}
        <form onSubmit={handleSubmitBank2} style={{ textAlign: "start", marginTop: "30px" }}>
          <div className="mb-3">
            <label htmlFor="Activate_2" className="form-label Activate">
              Activate
            </label>
            <input
              type="checkbox"
              id="status_2"
              name="status"
              checked={formDataBank2.status == 1}
              onChange={handleStatusChangeBank2}
              className="form-check-input Activate_2n"
            />
          </div>

          {/* Bank Name */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="bank_name_2" className="form-label">
                Bank Name
              </label>
              <input
                type="text"
                className="form-control"
                id="bank_name_2"
                name="bank_name"
                placeholder="Bank Name"
                value={formDataBank2.bank_name}
                onChange={handleInputChangeBank2}
                required
              />
            </div>

            {/* Bank Account Number */}
            <div className="col-md-6 mb-3">
              <label htmlFor="account_number_2" className="form-label">
                Bank Account Number
              </label>
              <div className="input-group">
                <span className="input-group-text">
                  {formDataBank2.currency}
                </span>
                <input
                  type="text"
                  className="form-control"
                  id="account_number_2"
                  name="account_number"
                  placeholder="Bank Account Number"
                  value={formDataBank2.account_number}
                  onChange={handleInputChangeBank2}
                  required
                />
              </div>
            </div>
          </div>

          {/* BIC/Swift */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="bic_swift_2" className="form-label">
                BIC/Swift
              </label>
              <input
                type="text"
                className="form-control"
                id="bic_swift_2"
                name="bic_swift"
                placeholder="BIC/Swift"
                value={formDataBank2.bic_swift}
                onChange={handleInputChangeBank2}
                required
              />
            </div>

            {/* Bank Address */}
            <div className="col-md-6 mb-3">
              <label htmlFor="bank_address_2" className="form-label">
                Bank Address
              </label>
              <input
                type="text"
                className="form-control"
                id="bank_address_2"
                name="bank_address"
                placeholder="Bank Address"
                value={formDataBank2.bank_address}
                onChange={handleInputChangeBank2}
                required
              />
            </div>
          </div>

          {/* Supported Payments */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="supported_payments_2" className="form-label">
                Supported Payments
              </label>
              <input
                type="text"
                className="form-control"
                id="supported_payments_2"
                name="supported_payments"
                placeholder="Supported Payments"
                value={formDataBank2.supported_payments}
                onChange={handleInputChangeBank2}
                required
              />
            </div>

            {/* Company Name */}
            <div className="col-md-6 mb-3">
              <label htmlFor="company_name_2" className="form-label">
                Company Name
              </label>
              <input
                type="text"
                className="form-control"
                id="company_name_2"
                name="company_name"
                placeholder="Company Name"
                value={formDataBank2.company_name}
                onChange={handleInputChangeBank2}
                required
              />
            </div>
          </div>

          {/* Company Address */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="company_address_2" className="form-label">
                Company Address
              </label>
              <input
                type="text"
                className="form-control"
                id="company_address_2"
                name="company_address"
                placeholder="Company Address"
                value={formDataBank2.company_address}
                onChange={handleInputChangeBank2}
                required
              />
            </div>

            {/* Reference Field */}
            <div className="col-md-6 mb-3">
              <label htmlFor="reference_field_2" className="form-label">
                Reference Field
              </label>
              <input
                type="text"
                className="form-control"
                id="reference_field_2"
                name="reference_field"
                placeholder="Reference Field"
                value={formDataBank2.reference_field}
                onChange={handleInputChangeBank2}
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
  );
};

export default StoreNewBank;
