import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BASE_URL = "https://sofineer.com/kttoapi/api/bank-info";

const UserView = ({ userId }) => {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/showDetail/${userId}`);
        setUserDetails(response.data);
      } catch (err) {
        setError('not submitted bank details yet');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserDetails();
    }
  }, [userId]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!userDetails) {
    return <p>No user details found.</p>;
  }

  return (
    <div className="container">
      <h4>Bank Details</h4>
      <div className="bnk-detail mt-3">
        <table className="table table-sm">
          <tbody>
          <tr>
              <td><strong>Email :</strong></td>
              <td>{userDetails.email}</td>
              <td><strong>Create at :</strong></td>
              <td>{new Date(userDetails.created_at).toISOString().split('T')[0]}</td>
            </tr>
            <tr>
              <td><strong>Bank Name:</strong></td>
              <td>{userDetails.bank_name}</td>
              <td><strong>BIC/Swift:</strong></td>
              <td>{userDetails.bic_swift}</td>
            </tr>
            <tr>
              <td><strong>Reference Field:</strong></td>
              <td>{userDetails.reference_field}</td>
              <td><strong>Supported Payments:</strong></td>
              <td>{userDetails.supported_payments}</td>
            </tr>
            <tr>
              <td><strong>Bank Address:</strong></td>
              <td>{userDetails.bank_address}</td>
              <td><strong>Company Name:</strong></td>
              <td>{userDetails.company_name}</td>
            </tr>
            <tr>
              <td><strong>Company Address:</strong></td>
              <td>{userDetails.company_address}</td>
              <td><strong>Account Number:</strong></td>
              <td>{userDetails.account_number}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserView;
