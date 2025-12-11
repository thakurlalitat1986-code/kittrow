import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import UserBankinfo from "../components/UserBankinfo";


const AdminBankinfo = ({ fiatSymbol, current_transactionType, activeTab }) => { 
  const [bankInfoList, setBankInfoList] = useState([]);

  useEffect(() => {
    // Check if fiatSymbol is either 'USD' or 'EUR', then fetch corresponding data
    const fetchBankInfo = async () => {
      try {
        const url = `https://sofineer.com/kttoapi/api/bank-info/${fiatSymbol}-currency`;
        const response = await axios.get(url);
        setBankInfoList(
          Array.isArray(response.data) ? response.data : [response.data]
        ); // Ensure it's an array
      } catch (error) {
        console.error("Error fetching bank info:", error);
      }
    };

    if (fiatSymbol) {
      fetchBankInfo();
    }
  }, [fiatSymbol]); // Dependency array ensures the effect runs whenever fiatSymbol changes
  useEffect(() => {
    // Here, you can use the activeTab to render or perform actions based on the active tab value.
    console.log("Current active tab:", activeTab);
    // For example, load different bank info or adjust the behavior of the component
  }, [activeTab]);
  return (
    <>  
    {/* <h1><strong>Conversion Type:</strong> {current_transactionType}</h1>  */}
    {current_transactionType === 'Sell' || activeTab === 'sell' ? (

  <UserBankinfo />
) : (
  <div className="bnk-detail mt-3">
    {bankInfoList.length > 0 ? (
      <table className="table table-sm">
        <tbody>
          {bankInfoList.map((info, index) => (
            <React.Fragment key={index}>
              <tr>
                <td><strong>Bank Name:</strong></td>
                <td>{info.bank_name}</td>
                <td><strong>BIC/Swift:</strong></td>
                <td>{info.bic_swift}</td>
              </tr>
              <tr>
                <td><strong>Reference Field:</strong></td>
                <td>{info.reference_field}</td>
                <td><strong>Supported Payments:</strong></td>
                <td>{info.supported_payments}</td>
              </tr>
              <tr>
                <td><strong>Bank Address:</strong></td>
                <td>{info.bank_address}</td>
                <td><strong>Company Name:</strong></td>
                <td>{info.company_name}</td>
              </tr>
              <tr>
                <td><strong>Company Address:</strong></td>
                <td>{info.company_address}</td>
                <td><strong>Account Number:</strong></td>
                <td>{info.account_number}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    ) : (
      <p className="text-center">No data available.</p>
    )}
  </div>
)}

    </>
  );
};

export default AdminBankinfo;
