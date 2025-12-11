import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import DataTable from "react-data-table-component";
import { CSVLink } from "react-csv";
import "./userlist.css";

const UsersideTransiction = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [searchText, setSearchText] = useState("");
  const [uploadingRows, setUploadingRows] = useState({}); // Track uploading status per row

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        "https://sofineer.com/kttoapi/api/transactionsbyid",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setTransactions(response.data.transactions);
    } catch (err) {
      setError("Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = async (e, transactionId, email) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) {
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setUploadingRows((prev) => ({ ...prev, [transactionId]: true })); // Mark this row as uploading

    const formData = new FormData();
    formData.append("payment_prof", selectedFile);
    formData.append("id", transactionId);
    formData.append("status", 2);
    formData.append("email", email);

    try {
      await axios.post(
        "https://sofineer.com/kttoapi/api/upload-payment-prof",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setSuccessMessage("File uploaded successfully!");
      fetchTransactions();
    } catch (err) {
      console.error(err);
      setSuccessMessage("Failed to upload file.");
    } finally {
      setUploadingRows((prev) => ({ ...prev, [transactionId]: false })); // Reset uploading status for this row
      setTimeout(() => setSuccessMessage(""), 3000);
      setFile(null);
    }
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.email.toLowerCase().includes(searchText.toLowerCase()) ||
    transaction.id.toString().includes(searchText) ||
    transaction.transaction_type.toLowerCase().includes(searchText.toLowerCase()) ||
    transaction.criptoname.toLowerCase().includes(searchText.toLowerCase()) ||
    transaction.currencyname.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      name: "Id",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: "Type",
      selector: (row) => row.transaction_type.toUpperCase(),
      sortable: true,
    },
    {
      name: "From",
      selector: (row) => {
        if (row.transaction_type === "buy") {
          return `${parseFloat(row.crypto_amount).toFixed(2)} ${row.currencyname}`;
        } else if (row.transaction_type === "sell") {
          return `${parseFloat(row.crypto_amount).toFixed(2)} ${row.criptoname}`;
        }
        return null;
      },
      sortable: true,
    },
    {
      name: "To",
      selector: (row) => {
        if (row.transaction_type === "buy") {
          return `${parseFloat(row.converted_amount).toFixed(2)} ${row.criptoname}`;
        } else if (row.transaction_type === "sell") {
          return `${parseFloat(row.converted_amount).toFixed(2)} ${row.currencyname}`;
        }
        return null;
      },
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => {
        switch (row.status) {
          case 0:
            return "Pending";
          case 1:
            return "Completed";
          case 2:
            return "Reviewing";
          case 3:
            return "Rejected";
          default:
            return "Unknown";
        }
      },
      sortable: true,
    },
    {
      name: "Payment Proof",
      cell: (row) => (
        <div className="d-flex align-items-center gap-2">
          <div className="tyuy">
            <input
              type="file"
              name="payment_prof"
              id={`file-input-${row.id}`}
              onChange={(e) => handleFileChange(e, row.id, row.email)}
              accept="image/*, application/pdf"
              style={{ display: "none" }}
            />
            <label
              htmlFor={`file-input-${row.id}`}
              style={{
                display: "inline-block",
                cursor: "pointer",
                padding: "5px 10px",
                backgroundColor: "#4CAF50",
                color: "white",
                borderRadius: "5px",
              }}
            >
              Upload
            </label>
            {uploadingRows[row.id] && <span className="ml-2">Uploading...</span>} {/* Show uploading status for this row */}
          </div>

          <div
            className="viepfr"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {row.payment_prof && (
              <a
                href={`https://sofineer.com/kttoapi/storage/app/public/${row.payment_prof}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-link text-primary d-flex align-items-center"
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  padding: "0",
                  textDecoration: "none",
                }}
              >
                <i
                  className="bi bi-file-earmark-check"
                  style={{ marginRight: "5px", fontSize: "x-large" }}
                ></i>{" "}
              </a>
            )}
          </div>
        </div>
      ),
    },
  ];

  if (loading) return <div className="alert alert-info">Loading...</div>;
  if (error) return <div className="alert alert-danger">Error: {error}</div>;

  return (
    <div className="container my-4">
      <h2 className="mb-4">Transactions</h2>

      {successMessage && (
        <div
          className={`alert ${
            successMessage.includes("successfully")
              ? "alert-success"
              : "alert-danger"
          } fade show`}
          role="alert"
        >
          {successMessage}
        </div>
      )}

      <div className="">
        <input
          type="text"
          className="form-control"
          placeholder="Search transactions..."
          value={searchText}
          onChange={handleSearch}
        />
      </div>

      <div className="mb-3">
        <CSVLink
          data={transactions}
          filename="transactions.csv"
          className="btn btn-primary mt-3"
          target="_blank"
        >
          <i className="bi bi-arrow-down-circle"></i>
        </CSVLink>
      </div>

      <DataTable
        columns={columns}
        data={filteredTransactions}
        pagination
        highlightOnHover
        responsive
      />
    </div>
  );
};

export default UsersideTransiction;
