import React, { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";

const BASE_URL = "https://sofineer.com/kttoapi/api/bank-info";

const AlluserBankList = ({ onEdit, onDelete }) => {
  const [bankInfo, setBankInfo] = useState([]);
  const [message, setMessage] = useState("");
  const [filterText, setFilterText] = useState("");

  // Fetch bank information
  const fetchBankInfo = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/userSBanks`);
      if (response.data && Array.isArray(response.data)) {
        setBankInfo(response.data);
      }
    } catch (error) {
      console.error("Error fetching bank information:", error);
      setMessage("Error fetching existing data.");
    }
  };

  useEffect(() => {
    fetchBankInfo();
  }, []);

  // Handle edit action
  const handleEdit = (id) => {
    const selectedBank = bankInfo.find((bank) => bank.id === id);
    onEdit(selectedBank);
  };

  // Handle delete action
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this bank information?")) {
      try {
        await axios.delete(`${BASE_URL}/${id}`);
        setMessage("Bank information deleted successfully!");
        fetchBankInfo();
        setTimeout(() => {
          setMessage("");
        }, 3000);
      } catch (error) {
        console.error("Error deleting bank information:", error);
        setMessage("Error deleting bank information.");
        setTimeout(() => {
          setMessage("");
        }, 3000);
      }
    }
  };

  // Define columns for the table, adding new fields
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      sortable: true,
    },
    {
      name: "Bank Name",
      selector: (row) => row.bank_name,
      sortable: true,
    },
    {
      name: "Account Number",
      selector: (row) => row.account_number,
      sortable: true,
    },
    {
      name: "BIC/SWIFT",
      selector: (row) => row.bic_swift,
      sortable: true,
    },
    {
      name: "Supported Payments",
      selector: (row) => row.supported_payments,
      sortable: true,
    },
    {
      name: "Company Name",
      selector: (row) => row.company_name,
      sortable: true,
    },
    {
      name: "Actions",
      button: true,
      cell: (row) => (
        <div>
          <button
            className="badge bg-warning m-1"
            style={{ border: "none" }}
            onClick={() => handleEdit(row.id)} 
          >
            Edit
          </button>
          <button
            className="badge bg-danger m-1"
            style={{ border: "none" }}
            onClick={() => handleDelete(row.id)} // Trigger the delete function
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  const filteredData = bankInfo.filter(
    (info) =>
      info.bank_name.toLowerCase().includes(filterText.toLowerCase()) ||
      info.account_number.toLowerCase().includes(filterText.toLowerCase()) ||
      info.bic_swift.toLowerCase().includes(filterText.toLowerCase()) ||
      info.supported_payments.toLowerCase().includes(filterText.toLowerCase()) ||
      info.company_name.toLowerCase().includes(filterText.toLowerCase()) 
  );

  return (
    <div className="container mt-4">
      {message && <div className="alert alert-info">{message}</div>}
      <h5 className="card-title mb-2">All User's Bank List</h5>
      <input
        type="text"
        placeholder="Search"
        className="form-control mb-2"
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />
      <DataTable
        columns={columns}
        data={filteredData}
        pagination
        highlightOnHover
        fixedHeader
      />
    </div>
  );
};

export default AlluserBankList;
