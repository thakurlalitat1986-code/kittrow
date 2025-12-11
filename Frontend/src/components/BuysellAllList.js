import React, { useEffect, useState } from "react";
import axios from "axios";
import DataTable from "react-data-table-component"; // Import DataTable
import { CSVLink } from "react-csv"; // Import CSVLink for CSV export
import "bootstrap/dist/css/bootstrap.min.css";
import "./userlist.css"; // Optional custom styles

const BuysellAllList = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [searchText, setSearchText] = useState(""); // For search functionality
  const [fromDate, setFromDate] = useState(""); // For 'from' date
  const [toDate, setToDate] = useState(""); // For 'to' date

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        "https://sofineer.com/kttoapi/api/getAllTransactions",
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

  const handleUpdateStatus = async (id, newStatus, email) => {
    try {
      const response = await axios.post(
        `https://sofineer.com/kttoapi/api/StatusTransUpdate/${id}/status`,
        { status: parseInt(newStatus, 10), email },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setTransactions((prevTransactions) =>
        prevTransactions.map((transaction) =>
          transaction.id === id
            ? { ...transaction, status: response.data.data.status }
            : transaction
        )
      );

      setMessage("Transaction status updated successfully");
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setError("Failed to update transaction");
    }
  };

  const handleDeleteTransaction = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(
        `https://sofineer.com/kttoapi/api/deleteTransaction/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setTransactions(
        transactions.filter((transaction) => transaction.id !== id)
      );
      setMessage("Transaction deleted successfully");
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setError("Failed to delete transaction");
    }
  };

  // Filter transactions based on search text and date range
  const filteredTransactions = transactions.filter((transaction) => {
    // Convert searchText to a number if it's a valid number
    const searchTextNumber = isNaN(searchText) ? null : Number(searchText);
  
    // Filter by search text
    const isTextMatch =
      transaction.email.toLowerCase().includes(searchText.toLowerCase()) ||
      (searchTextNumber !== null && transaction.id === searchTextNumber) ||  // Match ID strictly if it's a valid number
      transaction.created_at.toString().includes(searchText);
  
    // Filter by date range (if dates are provided)
    const transactionDate = new Date(transaction.created_at);
    const isDateInRange =
      (!fromDate || transactionDate >= new Date(fromDate)) &&
      (!toDate || transactionDate <= new Date(toDate));
  
    return isTextMatch && isDateInRange;
  });
  

  const columns = [
    {
      name: "Order Id",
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
      name: "Date",
      selector: (row) => {
        const date = new Date(row.created_at);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${year}/${month}/${day}`;
      },
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => (
        <select
          className="form-select form-select-sm"
          value={row.status}
          onChange={(e) =>
            handleUpdateStatus(row.id, e.target.value, row.email)
          }
        >
          <option value={0}>Pending</option>
          <option value={1}>Completed</option>
          <option value={2}>Reviewing</option>
          <option value={3}>Rejected</option>
        </select>
      ),
    },
    {
      name: "Payment Proof",
      selector: (row) =>
        row.payment_prof ? (
          <a
            href={`https://sofineer.com/kttoapi/storage/app/public/${row.payment_prof}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-link text-primary"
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
            ></i>
          </a>
        ) : (
          "No Proof"
        ),
    },
    {
      name: "Actions",
      button: true,
      cell: (row) => (
        <button
          className="btn btn-danger btn-sm"
          onClick={() => handleDeleteTransaction(row.id)}
        >
          Delete
        </button>
      ),
    },
  ];

  // Function to format the data for CSV
  const exportToCSV = () => {
    return filteredTransactions.map((transaction) => ({
      "Order Id": transaction.id,
      Email: transaction.email,
      Type: transaction.transaction_type.toUpperCase(),
      Crypto: transaction.criptoname,
      Currency: transaction.currencyname,
      From: parseFloat(transaction.crypto_amount).toFixed(2),
      To: parseFloat(transaction.converted_amount).toFixed(2),
      Status:
        transaction.status === 0
          ? "Pending"
          : transaction.status === 1
          ? "Completed"
          : transaction.status === 2
          ? "Reviewing"
          : "Rejected",
    }));
  };

  if (loading) return <div className="alert alert-info">Loading...</div>;
  if (error) return <div className="alert alert-danger">Error: {error}</div>;

  return (
    <div className="container my-4">
      {message && <div className="alert alert-success">{message}</div>}
      <h5 className="mb-4">Buy/Sell Order</h5>

      <div className="d-flex justify-content-between mb-3">
        <input
          type="text"
          className="form-control me-3"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <div className="d-flex">
        <span className="p-2">From</span>
          <input
            type="date"
            className="form-control me-2"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            placeholder="From Date"
          />
          <span className="p-2">To</span>
          <input
            type="date"
            className="form-control"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            placeholder="To Date"
          />
        </div>

        
      </div> 
      <CSVLink
          data={exportToCSV()}
          filename={"transactions.csv"}
          className="btn btn-primary mb-3"
        >
<i class="bi bi-arrow-down-circle"></i></CSVLink>

      <DataTable
        title="Transaction List"
        columns={columns}
        data={filteredTransactions}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[ 10, 15, 20]}
        highlightOnHover
        fixedHeader
        searchable
      />
    </div>
  );
};

export default BuysellAllList;
