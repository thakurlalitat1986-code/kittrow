import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const AllExchangeList = () => {
    const [exchanges, setExchanges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // Number of items per page

    useEffect(() => {
        const fetchExchangeHistory = async () => {
            const token = localStorage.getItem('token');
            const headers = token ? { Authorization: `Bearer ${token}` } : {};

            try {
                const response = await axios.get(
                    'https://sofineer.com/kttoapi/api/admin/all-exchanges',
                    { headers }
                );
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

    // Calculate total pages
    const totalPages = Math.ceil(exchanges.length / itemsPerPage);

    // Get current items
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
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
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
            {/* Pagination Controls */}
            <nav>
                <ul className="pagination">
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

export default AllExchangeList;
