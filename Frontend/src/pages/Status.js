import React, { useState, useEffect } from "react";
import axios from "axios";
import "./5pagescommon.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Status = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [exchanges, setExchanges] = useState([]);
  const [error, setError] = useState("");

  // Fetch all data on component mount
  useEffect(() => {
    const fetchAllExchanges = async () => {
      try {
        const response = await axios.post(
          "https://sofineer.com/kttoapi/api/get-exchanges"
        );
        setExchanges(response.data.data);
      } catch (err) {
        setError("Error fetching default data. Please try again.");
      }
    };
    fetchAllExchanges();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "https://sofineer.com/kttoapi/api/get-exchanges",
        { wallet_address: walletAddress }
      );
      setExchanges(response.data.data);
      setError("");
    } catch (err) {
      setError("Error fetching data. Please try again.");
    }
  };

  return (
    <div>
      <section className="container cont-p sec-space">
        <div className="row justify-content-center">
          <div className="col-sm-10">
            <div className="sup-fm-part-new">
              <div className="id-fm">
                <h3 className="c-title">
                  Enter your wallet address to get the status
                </h3>
                <form className="row" onSubmit={handleSubmit}>
                  <div className="col-8">
                    <input
                      type="text"
                      className="wallet_address form-control"
                      placeholder="Wallet Address"
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                    />
                  </div>
                  <div className="col-2">
                    <button type="submit" className="btn btn-primary mb-3">
                      Check
                    </button>
                  </div>
                </form>
              </div>
              {error && <p className="text-danger">{error}</p>}
              {exchanges.length > 0 ? (
                <>
                  <h3 className="c-title">
                    Currencies available for exchange on Kitrow
                  </h3>
                  <div className="tb-part">
                    <div className="table-responsive">
                      {" "}
                      {/* Ensure table-responsive is wrapping the table */}
                      <table className="table mytble table-dark">
                        <thead>
                          <tr>
                            <th>Email</th>
                            <th>Wallet Address</th>
                            <th>From Crypto</th>
                            <th>To Crypto</th>
                            <th>Amount</th>
                            <th>Converted Amount</th>
                            <th>Created At</th>
                          </tr>
                        </thead>
                        <tbody>
                          {exchanges.map((exchange) => (
                            <tr key={exchange.id}>
                              <td>{exchange.email}</td>
                              <td>{exchange.wallet_address}</td>
                              <td>{exchange.from_crypto}</td>
                              <td>{exchange.to_crypto}</td>
                              <td>{parseFloat(exchange.amount).toFixed(2)}</td>
                              <td>
                                {parseFloat(exchange.converted_amount).toFixed(
                                  2
                                )}
                              </td>
                              <td>
                                {new Date(exchange.created_at).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              ) : (
                <p>No exchanges found.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Status;
