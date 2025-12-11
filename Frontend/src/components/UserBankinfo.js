import React, { useEffect, useState } from "react";
import axios from "axios";

const UserBankinfo = () => {
  const [bankInfo, setBankInfo] = useState(null); // Store the bank info
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Get logged-in user ID from localStorage
    const userId = localStorage.getItem("userId");

    if (userId) {
      // Fetch the existing bank info when the component mounts
      const fetchBankInfo = async () => {
        try {
          const response = await axios.get(
            `https://sofineer.com/kttoapi/api/bank-info/show/${userId}`
          );
          if (response.data) {
            setBankInfo(response.data); // Set bank info to state
          } else {
            setMessage("No bank info found.");
          }
        } catch (error) {
          console.error("Error fetching bank info:", error);
          setMessage("Failed to fetch bank info.");
        }
      };

      fetchBankInfo();
    } else {
      // Handle case where no user is logged in
      setMessage("User is not logged in.");
    }
  }, []); // Empty dependency array ensures the effect runs only once

  return (
    <div>
      {/* {message && <p>{message}</p>} */}
      {bankInfo ? (
        <div className="bnk-detail mt-3 ">
          <table className="table table-sm">
            <tbody>
              <tr>
                <td>
                  <strong>Bank Name:</strong>
                </td>
                <td>{bankInfo.bank_name}</td>
                <td>
                  <strong>BIC/Swift:</strong>
                </td>
                <td>{bankInfo.bic_swift}</td>
              </tr>
              <tr>
                <td>
                  <strong>Reference Field:</strong>
                </td>
                <td>{bankInfo.reference_field}</td>
                <td>
                  <strong>Supported Payments:</strong>
                </td>
                <td>{bankInfo.supported_payments}</td>
              </tr>
              <tr>
                <td>
                  <strong>Bank Address:</strong>
                </td>
                <td>{bankInfo.bank_address}</td>
                <td>
                  <strong>Company Name:</strong>
                </td>
                <td>{bankInfo.company_name}</td>
              </tr>
              <tr>
                <td>
                  <strong>Company Address:</strong>
                </td>
                <td>{bankInfo.company_address}</td>
                <td>
                  <strong>Account Number:</strong>
                </td>
                <td>{bankInfo.account_number}</td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p>.</p>
      )}
    </div>
  );
};

export default UserBankinfo;
