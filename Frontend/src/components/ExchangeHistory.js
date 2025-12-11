import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const ExchangeHistory = () => {
    const [exchanges, setExchanges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1); // Current page
    const itemsPerPage = 5; // Number of items per page

    useEffect(() => {
        // Function to fetch exchange history
        const fetchExchangeHistory = async () => {
            const token = localStorage.getItem('token'); // Assuming you store the token in localStorage
            try {
                const response = await axios.get('https://sofineer.com/kttoapi/api/exchange', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setExchanges(response.data.data);
            } catch (err) {
                setError('Failed to fetch exchange history');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchExchangeHistory();
    }, []);

    // Calculate the total number of pages
    const totalPages = Math.ceil(exchanges.length / itemsPerPage);

    // Get the items to display for the current page
    const currentItems = exchanges.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="container my-4 user-sec">
            <div className="acc-set">
                <table className="table dstable">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Email</th>
                            <th scope="col">Wallet Address</th>
                            <th scope="col">From Crypto</th>
                            <th scope="col">To Crypto</th>
                            <th scope="col">Amount</th>
                            <th scope="col">Converted Amount</th>
                            <th scope="col">Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentItems.map((exchange) => (
                            <tr key={exchange.id}>
                                <td>{exchange.id}</td>
                                <td>{exchange.email}</td>
                                <td>{exchange.wallet_address}</td>
                                <td>{exchange.from_crypto}</td>
                                <td>{exchange.to_crypto}</td>
                                <td>{exchange.amount}</td>
                                <td>{exchange.converted_amount}</td>
                                <td>{new Date(exchange.created_at).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
                {/* Pagination Controls */}
                <nav>
                <ul className="pagination ">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>
                    </li>
                    {Array.from({ length: totalPages }, (_, index) => (
                        <li
                            key={index}
                            className={`page-item ${
                                currentPage === index + 1 ? 'active' : ''
                            }`}
                        >
                            <button
                                className="page-link"
                                onClick={() => handlePageChange(index + 1)}
                            >
                                {index + 1}
                            </button>
                        </li>
                    ))}
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                        <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default ExchangeHistory;
