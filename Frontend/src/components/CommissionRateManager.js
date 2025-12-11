import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "react-data-table-component"; // Import DataTable

const CommissionRateManager = () => {
  const [formData, setFormData] = useState({
    commission_rate: "", // Set initial value as empty string
    commission_value: "", // Set initial value as empty string
    makePairs: "", // Set the current makePairs
  });
  const [message, setMessage] = useState("");
  const [commissionRates, setCommissionRates] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [filterText, setFilterText] = useState(""); // For storing the filter text

  // Fetch existing commission rates when the component mounts
  const fetchCommissionRates = async () => {
    try {
      const response = await axios.get(
        "https://sofineer.com/kttoapi/api/commission-rates"
      );
      if (response.data && Array.isArray(response.data)) {
        setCommissionRates(response.data); // Update commissionRates with the fetched data
      }
    } catch (error) {
      console.error("Error fetching commission rates:", error);
      setMessage("Error fetching existing data.");
    }
  };

  useEffect(() => {
    fetchCommissionRates(); // Fetch commission rates on component mount
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setErrorMessage(""); // Reset error message on every input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Regex for validating format like '0.5 - 1'
    const regex = /^\d+(\.\d+)?-\d+(\.\d+)?$/;

    // Check if commission_rate matches the desired format
    if (!regex.test(formData.commission_rate)) {
      setErrorMessage("Please use the format: 0.5-1");
      return; // Stop form submission if the format is incorrect
    }

    try {
      const dataToSend = {
        commission_rate: formData.commission_rate, // Send the value as it is
        commission_value: formData.commission_value,
        makePairs: formData.makePairs, // Set the current makePairs
      };

      if (editingId) {
        // If editing an existing commission rate, make PUT request
        const response = await axios.put(
          `https://sofineer.com/kttoapi/api/update-commission-rates/${editingId}`,
          dataToSend
        );
        setMessage("Commission range updated successfully!");
      } else {
        // POST request to create a new commission rate
        const response = await axios.post(
          "https://sofineer.com/kttoapi/api/commission-rates",
          dataToSend
        );
        setMessage("Commission range saved successfully!");
      }

      // Refresh commission rates
      fetchCommissionRates();

      // Reset form data and editing state
      setFormData({ commission_rate: "", commission_value: "", makePairs: "" });
      setEditingId(null);

      // Hide message after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      console.error("Error submitting form data:", error);
      setMessage("Error submitting form data.");
      setTimeout(() => {
        setMessage("");
      }, 3000);
    }
  };

  const handleEdit = (id) => {
    const selectedRate = commissionRates.find((rate) => rate.id === id);
    if (selectedRate) {
      setFormData({
        commission_rate: selectedRate.commission_rate, // Set the current rate
        commission_value: selectedRate.commission_value, // Set the current value
        makePairs: selectedRate.makePairs, // Set the current makePairs
      });
      setEditingId(id); // Set editing ID to update
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this commission rate?")) {
      try {
        await axios.delete(
          `https://sofineer.com/kttoapi/api/delete-commission-rates/${id}`
        );
        setMessage("Commission rate deleted successfully!");
        fetchCommissionRates(); // Refresh the list after deleting
        setTimeout(() => {
          setMessage("");
        }, 3000);
      } catch (error) {
        console.error("Error deleting commission rate:", error);
        setMessage("Error deleting commission rate.");
        setTimeout(() => {
          setMessage("");
        }, 3000);
      }
    }
  };

  // Define columns for the DataTable
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      sortable: true,
    },
    {
      name: "Pairs",
      selector: (row) => row.makePairs,
      sortable: true,
    },
    {
      name: "Range",
      selector: (row) => row.commission_rate,
      sortable: true,
    },
    {
      name: "Value",
      selector: (row) => row.commission_value,
      sortable: true,
    },
    {
      name: "Actions",
      button: true,
      cell: (row) => (
        <div id="btnid">
          <button
            className="badge  bg-warning m-1 p-2" style={{ border: 'none' }}
            onClick={() => handleEdit(row.id)}
          >
            Update
          </button>
          <button
            className="badge bg-danger   p-2" style={{ border: 'none' }}
            onClick={() => handleDelete(row.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  // Filter commissionRates based on filterText
  const filteredData = commissionRates.filter(
    (rate) =>
      rate.makePairs.toLowerCase().includes(filterText.toLowerCase()) ||
      rate.commission_rate.toLowerCase().includes(filterText.toLowerCase()) ||
      rate.commission_value.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          {message && <div className="mt-3 alert alert-info">{message}</div>}

          <h5 className="card-title text-justify">Range Information</h5>
          <div className="card mt-2">
            <div className="card-body">
              <form onSubmit={handleSubmit} style={{ textAlign: "start" }}>
                <div className="row">
                  <div className="col-md-3 mb-3">
                    <label htmlFor="commissionRange" className="form-label">
                      Set Pair
                    </label>
                    <select
                      className="form-control"
                      id="makePairs"
                      name="makePairs"
                      value={formData.makePairs}
                      onChange={handleChange}
                      required
                    >
                      <option selected value="BTC-USD">BTC-USD</option>
                      <option value="USDT-USD">USDT-USD</option>
                      <option value="ETH-USD">ETH-USD</option>
                      <option value="USDC-USD">USDC-USD</option>
                      <option value="BTC-EURO">BTC-EURO</option>
                      <option value="USDT-EURO">USDT-EURO</option>
                      <option value="ETH-EURO">ETH-EURO</option>
                      <option value="USDC-EURO">USDC-EURO</option>
                      <option value="USD-BTC">USD-BTC</option>
                      <option value="USD-USDT">USD-USDT</option>
                      <option value="USD-ETH"> USD-ETH</option>
                      <option value="USD-USDC">USD-USDC</option>
                      <option value="EURO-BTC">EURO-BTC</option>
                      <option value="EURO-USDT">EURO-USDT</option>
                      <option value="EURO-ETH"> EURO-ETH</option>
                      <option value="EURO-USDC">EURO-USDC</option>
                    </select>
                  </div>

                  <div className="col-md-3 mb-3">
                    <label htmlFor="commissionRange" className="form-label">
                      Range
                    </label>
                    <input
                      type="text"
                      placeholder="0.5 - 1"
                      className="form-control"
                      id="commission_rate"
                      name="commission_rate"
                      value={formData.commission_rate}
                      onChange={handleChange}
                      required
                    />
                    {errorMessage && (
                      <div className="text-danger mt-2">{errorMessage}</div>
                    )}
                  </div>
                  <div className="col-md-3 mb-3">
                    <label htmlFor="commission_value" className="form-label">
                      Value
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="commission_value"
                      name="commission_value"
                      placeholder="0.1"
                      value={formData.commission_value}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-3 mt-4">
                    <button type="submit" className="btn btn-primary">
                      {editingId ? "Update" : "Save/Update"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Commission Ranges Table */}
          <div className="mt-4">
            {/* Add a filter input above the table */}
            <div className="mb-3">
              <input
                type="text"
                placeholder="Search by Pair, Range, or Value"
                className="form-control"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>

            <DataTable
              title="Commission Rates"
              columns={columns} // Pass the columns definition
              data={filteredData} // Pass the filtered data
              pagination // Enable pagination
              paginationPerPage={10} // Set default rows per page
              paginationRowsPerPageOptions={[5, 10, 15, 20]} // Pagination options
              highlightOnHover // Highlight row on hover
              fixedHeader // Make table header sticky
              searchable // Enable searching
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommissionRateManager;
