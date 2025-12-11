import React, { useState, useEffect, useCallback } from "react";
import Select from "react-select";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DashboardBuy.css";
import { useNavigate } from "react-router-dom";
import AdminBankinfo from "../components/AdminBankinfo";

const DashboardBuy = () => {
  const [cryptocurrencies, setCryptocurrencies] = useState([]);
  const [fiatCurrencies, setFiatCurrencies] = useState([]);
  const [cryptoSell, setCryptoSell] = useState("");
  const [cryptoBuy, setCryptoBuy] = useState("");
  const [currencySell, setCurrencySell] = useState("");
  const [currencyBuy, setCurrencyBuy] = useState("");
  const [cryptoAmountSell, setCryptoAmountSell] = useState(1);
  const [cryptoAmountBuy, setCryptoAmountBuy] = useState(1500);
  const [convertedAmountSell, setConvertedAmountSell] = useState("");
  const [convertedAmountBuy, setConvertedAmountBuy] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("buy");
  const [success, setSuccess] = React.useState("");
  const [error, setError] = React.useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [recipientValidationMessage, setRecipientValidationMessage] =
    useState("");
  const [showRecipientValidationMessage, setShowRecipientValidationMessage] =
    useState(false);

  const fiatLogos = {
    USD: "/kittrow/images/currency/usd_90681e5a82.svg",
    EUR: "/kittrow/images/currency/eur_2fb3ea3cae.svg",
  };

  const allowedFiats = Object.keys(fiatLogos);

  const cryptoSymbols = ["BTC", "USDT", "ETH", "USDC"]; // Filter only these symbols
  const navigate = useNavigate();

  const cryptoUrl = "https://sofineer.com/kttoapi/api/cryptos";
  const fiatUrl = "https://sofineer.com/kttoapi/api/fiats";
  const conversionCryptoToFiatUrl = "https://sofineer.com/kttoapi/api/convert";
  const conversionFiatToCryptoUrl =
    "https://sofineer.com/kttoapi/api/convertfiat";

  const fetchData = async () => {
    try {
      const [cryptoResponse, fiatResponse] = await Promise.all([
        fetch(cryptoUrl),
        fetch(fiatUrl),
      ]);
      const cryptoData = await cryptoResponse.json();
      const fiatData = await fiatResponse.json();

      // Filter only specific cryptocurrencies (BTC, USDT, ETH, USDC)
      const filteredCryptos = cryptoData.filter((crypto) =>
        cryptoSymbols.includes(crypto.symbol)
      );

      // Filter only USD and EUR from fiat currencies
      const filteredFiats = fiatData.filter(
        (fiat) => fiat.symbol === "USD" || fiat.symbol === "EUR"
      ); 

      setCryptocurrencies(filteredCryptos);
      setFiatCurrencies(filteredFiats);

      const defaultCryptoId = filteredCryptos[0]?.id;
      const defaultCurrencyId =
        filteredFiats.find((fiat) => fiat.symbol === "USD")?.id ||
        filteredFiats[0]?.id;

      setCryptoSell(defaultCryptoId);
      setCryptoBuy(defaultCryptoId);
      setCurrencySell(defaultCurrencyId);
      setCurrencyBuy(defaultCurrencyId);

      updateConversion(true, 1, defaultCryptoId, defaultCurrencyId);
      updateConversion(false, 1500, defaultCryptoId, defaultCurrencyId);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const updateConversion = useCallback(
    async (isSell, amount, cryptoId, currencyId) => {
      setLoading(true);

      const selectedCryptoId = cryptoId || (isSell ? cryptoSell : cryptoBuy);
      const selectedCurrencyId =
        currencyId || (isSell ? currencySell : currencyBuy);
      const conversionUrl = isSell
        ? conversionCryptoToFiatUrl
        : conversionFiatToCryptoUrl;
      const setConvertedAmount = isSell
        ? setConvertedAmountSell
        : setConvertedAmountBuy;

      if (
        !selectedCryptoId ||
        !selectedCurrencyId ||
        isNaN(amount) ||
        amount <= 0
      ) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(conversionUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cryptoId: selectedCryptoId,
            amount,
            currencyId: selectedCurrencyId,
            isCryptoToCurrency: isSell,
          }),
        });
        const data = await response.json();
        setLoading(false);

        if (data.convertedAmount) {
          const cryptoSymbol =
            cryptocurrencies.find((c) => c.id === selectedCryptoId)?.symbol ||
            "";
          setConvertedAmount(
            isSell
              ? `${data.currencySymbol || ""} ${data.convertedAmount}`
              : `${data.convertedAmount} ${cryptoSymbol}`
          );
        } else {
          setConvertedAmount("Conversion failed. Check inputs.");
        }
      } catch (error) {
        setConvertedAmount("Conversion error.");
        setLoading(false);
        console.error("Conversion error:", error);
      }
    },
    [cryptocurrencies, cryptoSell, cryptoBuy, currencySell, currencyBuy]
  );

  useEffect(() => {
    fetchData();
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === "sell") {
      updateConversion(true, cryptoAmountSell);
    } else {
      updateConversion(false, cryptoAmountBuy);
    }
  };

  const validateWalletAddress = (recipientAddress) => {
    // General regex for different wallet address formats
    const generalRegex =
      /^(1[a-km-zA-HJ-NP-Z1-9]{25,34}|3[a-km-zA-HJ-NP-Z1-9]{25,34}|[LM3][a-zA-HJ-NP-Z0-9]{26,33}|0x[a-fA-F0-9]{40}|[r][a-zA-Z0-9]{25,35})$/;

    // Check if the address matches the general format
    if (generalRegex.test(recipientAddress)) {
      return "Valid crypto wallet address.";
    } else {
      return "Invalid wallet address.";
    }
  };

  const handleConfirm = () => {
    const isChecked = document.getElementById("acceptterms").checked;
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to confirm an exchange..");
      setTimeout(() => {
        setError(""); // Clear the error after 3 seconds
      }, 3000);
      return;
    }

    const validationMessage = validateWalletAddress(recipientAddress);
    setRecipientValidationMessage(validationMessage);
    setShowRecipientValidationMessage(true);

    if (validationMessage.includes("Invalid")) {
      setError("Please enter a valid wallet address.");
      setTimeout(() => {
        setError(""); // Clear the error after 3 seconds
      }, 3000);
      return;
    }
     
    if (!isChecked) {
      setError("You must accept the terms to proceed.");
      setTimeout(() => {
        setError(""); // Clear the error after 3 seconds
      }, 3000);
      return;
    }


    const selectedCryptoSell = cryptocurrencies.find(
      (crypto) => crypto.id === parseInt(cryptoSell)
    );
    const selectedCryptoBuy = cryptocurrencies.find(
      (crypto) => crypto.id === parseInt(cryptoBuy)
    );
    const selectedCurrencySell = fiatCurrencies.find(
      (fiat) => fiat.id === parseInt(currencySell)
    );
    const selectedCurrencyBuy = fiatCurrencies.find(
      (fiat) => fiat.id === parseInt(currencyBuy)
    );

    const data = {
      cryptoSell: selectedCryptoSell?.name || "N/A",
      cryptoBuy: selectedCryptoBuy?.name || "N/A",
      currencySell: selectedCurrencySell?.name || "N/A",
      currencyBuy: selectedCurrencyBuy?.name || "N/A",
      cryptoAmountSell,
      cryptoAmountBuy,
      convertedAmountSell,
      convertedAmountBuy,
      recipientAddress,
    };

    let transactionData = {};

    if (activeTab === "sell" && cryptoAmountSell > 0) {
      transactionData = {
        transactionType: "sell",
        cryptoName: selectedCryptoSell?.name,
        cryptoAmount: cryptoAmountSell,
        currencyName: selectedCurrencySell?.name,
        convertedAmount: convertedAmountSell,
        walletAddress: recipientAddress,
      };
    } else if (activeTab === "buy" && cryptoAmountBuy > 0) {
      transactionData = {
        transactionType: "buy",
        cryptoName: selectedCryptoBuy?.name,
        cryptoAmount: cryptoAmountBuy,
        currencyName: selectedCurrencyBuy?.name,
        convertedAmount: convertedAmountBuy,
        walletAddress: recipientAddress,
      };
    }

    if (Object.keys(transactionData).length > 0) {
      const Urldata = "https://sofineer.com/kttoapi/api/buyselldata";
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      fetch(Urldata, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(transactionData),
      })
        .then((response) => response.json())
        .then((result) => {
          if (result.message) {
            if (result.transactionId && result.userEmail) {
              const { transactionId, userEmail, transaction_type, criptoname, currencyname, crypto_amount, converted_amount, wallet_address  } = result;
    
              // Navigate to the new page with transactionId and userEmail via state
              navigate("/Proof", {
                state: { transactionId, userEmail, transaction_type, criptoname, currencyname, crypto_amount, converted_amount, wallet_address  },
              });
            }     


          } else {
            setError(result.error || "An unknown error occurred.");
            setSuccess(""); // Clear any previous success message
          }
        })
        .catch((error) => {
          console.error("Error saving transaction data:", error);
          setError("An error occurred while processing the transaction.");
          setSuccess(""); // Clear success message if there's an error
        });
    }
  };

  return (
    <div className="dashboard-buy col-md-4" id="dashbord-sell">
      

      <div className="tab by-sl">
        <button
          className={`bs-tab tablinks ${activeTab === "buy" ? "active" : ""}`}
          onClick={() => handleTabClick("buy")}
        >
          Buy
        </button>
        <button
          className={`bs-tab tablinks ${activeTab === "sell" ? "active" : ""}`}
          onClick={() => handleTabClick("sell")}
        >
          Sell
        </button>
      </div>
      {activeTab === "sell" && (
        <div className="bs-tab-content active">
          <div className="cpt-f-w">
            <input
              type="number"
              id="cryptoAmountSell"
              value={cryptoAmountSell}
              onChange={(e) => {
                setCryptoAmountSell(e.target.value);
                updateConversion(true, e.target.value);
              }}
              className="c-inpt"
              placeholder="You Pay"
            />
            <div className="sel-c">
              <div className="dropdown sik-dropdown">
                <Select
                  options={cryptocurrencies.map((crypto) => ({
                    value: crypto.id,
                    label: crypto.symbol,
                    logo: crypto.logo,
                    symbol: crypto.symbol,
                  }))}
                  getOptionLabel={(e) => (
                    <div className="custom-option">
                      <img
                        src={e.logo}
                        alt={e.symbol}
                        width="20"
                        height="20"
                        style={{ marginRight: 8 }}
                      />
                      {e.symbol}
                    </div>
                  )}
                  value={cryptocurrencies.find(
                    (crypto) => crypto.id === parseInt(cryptoSell)
                  )}
                  onChange={(selectedOption) => {
                    setCryptoSell(selectedOption.value);
                    updateConversion(
                      true,
                      cryptoAmountSell,
                      selectedOption.value,
                      currencySell
                    );
                  }}
                />
              </div>
            </div>
          </div>

          <div className="cpt-f-w">
            <input
              type="text"
              id="convertedAmountSell"
              value={loading ? "Loading..." : convertedAmountSell || ""}
              readOnly
              className="c-inpt"
              placeholder="You Get"
            />

            <div className="sel-c">
              <div className="dropdown sik-dropdown">
                <Select
                  options={fiatCurrencies.map((fiat) => ({
                    value: fiat.id,
                    label: fiat.symbol,
                    fiatelogo: fiatLogos[fiat.symbol],
                  }))}
                  getOptionLabel={(fiat) => (
                    <div className="custom-option">
                      <img
                        src={fiat.fiatelogo}
                        alt={fiat.symbol}
                        width="20"
                        height="20"
                        style={{ marginRight: 8 }}
                      />
                      {fiat.label}
                    </div>
                  )}
                  // Ensure the value matches the structure of the options
                  value={fiatCurrencies
                    .map((fiat) => ({
                      value: fiat.id,
                      label: fiat.symbol,
                      fiatelogo: fiatLogos[fiat.symbol],
                    }))
                    .find((fiat) => fiat.value === parseInt(currencyBuy))}
                  onChange={(selectedOption) => {
                    setCurrencyBuy(selectedOption.value);
                    updateConversion(
                      false,
                      cryptoAmountBuy,
                      cryptoBuy,
                      selectedOption.value
                    );
                  }}
                />
              </div>
            </div>
          </div>
          <div className="fm-wrp">
            <label className="fm-wrplbl">Recipient Wallet</label>
            <input
              type="text"
              placeholder="Enter your wallet address"
              name="Walletaddress"
              class="fm-cntl"
              onChange={(e) => {
                setRecipientAddress(e.target.value);
                setShowRecipientValidationMessage(false);
              }}
            />
          </div>
        </div>
      )}

      {activeTab === "buy" && (
        <div className="bs-tab-content active">
          <div className="cpt-f-w">
            <input
              type="number"
              id="cryptoAmountBuy"
              value={cryptoAmountBuy}
              onChange={(e) => {
                setCryptoAmountBuy(e.target.value);
                updateConversion(false, e.target.value);
              }}
              className="c-inpt"
            />
            <div className="sel-c">
              <div className="dropdown sik-dropdown">
                <Select
                  options={fiatCurrencies.map((fiat) => ({
                    value: fiat.id,
                    label: fiat.symbol,
                    fiatelogo: fiatLogos[fiat.symbol],
                  }))}
                  getOptionLabel={(fiat) => (
                    <div className="custom-option">
                      <img
                        src={fiat.fiatelogo}
                        alt={fiat.symbol}
                        width="20"
                        height="20"
                        style={{ marginRight: 8 }}
                      />
                      {fiat.label}
                    </div>
                  )}
                  // Ensure the value matches the structure of the options
                  value={fiatCurrencies
                    .map((fiat) => ({
                      value: fiat.id,
                      label: fiat.symbol,
                      fiatelogo: fiatLogos[fiat.symbol],
                    }))
                    .find((fiat) => fiat.value === parseInt(currencyBuy))}
                  onChange={(selectedOption) => {
                    setCurrencyBuy(selectedOption.value);
                    updateConversion(
                      false,
                      cryptoAmountBuy,
                      cryptoBuy,
                      selectedOption.value
                    );
                  }}
                />
              </div>
            </div>
          </div>
          <div className="cpt-f-w">
            <input
              type="text"
              id="convertedAmountBuy"
              value={loading ? "Loading..." : convertedAmountBuy || ""}
              readOnly
              className="c-inpt"
              placeholder="You Get"
            />
            <div className="sel-c">
              <div className="dropdown sik-dropdown">
                <Select
                  options={cryptocurrencies.map((crypto) => ({
                    value: crypto.id,
                    label: crypto.symbol,
                    logo: crypto.logo,
                    symbol: crypto.symbol,
                  }))}
                  getOptionLabel={(e) => (
                    <div className="custom-option">
                      <img
                        src={e.logo}
                        alt={e.symbol}
                        width="20"
                        height="20"
                        style={{ marginRight: 8 }}
                      />
                      {e.symbol}
                    </div>
                  )}
                  value={cryptocurrencies.find(
                    (crypto) => crypto.id === parseInt(cryptoBuy)
                  )}
                  onChange={(selectedOption) => {
                    setCryptoBuy(selectedOption.value);
                    updateConversion(
                      false,
                      cryptoAmountBuy,
                      selectedOption.value,
                      currencyBuy
                    );
                  }}
                />
              </div>
            </div>
          </div>
          <div className="fm-wrp">
            <label className="fm-wrplbl">Recipient Wallet</label>
            <input
              type="text"
              placeholder="Enter your wallet address"
              name="Walletaddress"
              class="fm-cntl"
              onChange={(e) => {
                setRecipientAddress(e.target.value);
                setShowRecipientValidationMessage(false);
              }}
            />
          </div>
        </div>
      )}
      <>
        <div className="form-check">
          <input type="checkbox" class="form-check-input" id="acceptterms" name="acceptterms"/>
          <label class="form-check-label" for="acceptterms">
            I accept the terms & conditions
          </label>
        </div>
        <AdminBankinfo fiatSymbol={fiatCurrencies.find((fiat) => fiat.id === parseInt(currencyBuy))?.symbol}
          activeTab={activeTab} 
         /> 
         <div className="fm-wrp">
          <button
            type="button"
            className="btn btn-primary conti"
            onClick={handleConfirm}
          >
            Confirm
          </button>
        </div>
        <div>
        {error && <div className="alert alert-danger text-center">{error}</div>}
        {success && (
          <div className="alert alert-success text-center">{success}</div>
        )}
      </div>
      </>
      <div className="cnt-part">
        <h3>Useful Tips to Know</h3>
        <h5>We will process your transaction even if you:</h5>
        <ul>
          <li>
            Send a deposit in the wrong network, if this asset is supported by
            our service
          </li>
          <li>Create a transaction with the wrong coin</li>
          <li>Select an amount and then send a different one</li>
          <li>Send more than one deposit for the same transaction</li>
          <li>
            Send a deposit long after the exchange was created or completed
          </li>
        </ul>

        <h5>
          We will not be able to proceed with the transaction on the initial
          terms if you:
        </h5>
        <ul>
          <li>
            Send a deposit for a fixed-rate exchange after the rate expires,
            provided the rate declines over this timeframe
          </li>
          <li>Make a transaction using the wrong contract address</li>
        </ul>

        <h5>
          In these cases, we encourage you to contact our support team. The
          exchange can be continued from there, or alternatively, you are free
          to request a refund.
        </h5>

        <h5>How to Cancel an Exchange:</h5>
        <ul>
          <li>
            {" "}
            If you didn’t send any funds yet, there is no need to cancel the
            transaction; you can simply create a new one.
          </li>
          <li>
            If you have already sent the funds for the exchange, immediately
            contact our support team for assistance.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DashboardBuy;
