import React, { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import { useNavigate, useParams } from "react-router-dom";
import "./Exchange.css";
import AdminBankinfo from "../components/AdminBankinfo";

const Exchange = () => {
  const { cryptoSymbol, fiatAmountFromUrl, fiatSymbol, conversionType } =
    useParams();

  const [cryptocurrencies, setCryptocurrencies] = useState([]);
  const [fiatCurrencies, setFiatCurrencies] = useState([]);
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [selectedFiat, setSelectedFiat] = useState(null);
  const [cryptoAmount, setCryptoAmount] = useState("1");
  const [fiatAmount, setFiatAmount] = useState(fiatAmountFromUrl || "1500");
  const [convertedAmount, setConvertedAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingConversion, setLoadingConversion] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = React.useState("");
  const [isFiatToCrypto, setIsFiatToCrypto] = useState(false); // Default to false (crypto to fiat)
  const [walletAddress, setWalletAddress] = useState(""); // State to hold wallet address
  const [transactionType, setTransactionType] = useState("");
  const [recipientValidationMessage, setRecipientValidationMessage] =
    useState("");
  const [showRecipientValidationMessage, setShowRecipientValidationMessage] =
    useState(false);

  ///use exchange code
  useEffect(() => {
    // Get the current URL path
    const urlPath = window.location.pathname;

    // Regular expression to extract the values from the URL
    const regex = /\/exchange\/([^\/]+)\/([^\/]+)\/([^\/]+)\/([^\/]+)\/([^\/]+)/;
    const match = urlPath.match(regex);

    if (match && match.length === 6) {
      const Symbolfrom = match[1]; // ETH
      const GetNewvalue = match[2]; // 1 or fiatAmount
      const Symbolto = match[3]; // EUR
      const Echangtype = match[4]; // crypto or fiat
      const TransTyp = match[5];
      //alert(`Action: ${Action}`);
      // Set the state based on the exchange type
      if (Echangtype === "fiat") {
        setIsFiatToCrypto(true); // Set to fiat-to-crypto if exchange type is 'fiat'
        setFiatAmount(GetNewvalue); // Set the fiatAmount from the URL
        setSelectedFiat(Symbolfrom); // Replace selectedFiat with Symbolfrom (e.g., ETH)
        setSelectedCrypto(Symbolto); // Replace selectedCrypto with Symbolto (e.g., EUR)
      } else {
        setIsFiatToCrypto(false); // Default to crypto-to-fiat if not 'fiat'
        setCryptoAmount(GetNewvalue); // Set the cryptoAmount from the URL
        setSelectedFiat(Symbolto); // Replace selectedFiat with Symbolfrom (e.g., EUR)
        setSelectedCrypto(Symbolfrom); // Replace selectedCrypto with Symbolto (e.g., BTC)
      }
       // Pass TransTyp to AdminBankinfo component
       setTransactionType(TransTyp);
    }
  }, []);

  const cryptoApiUrl = "https://sofineer.com/kttoapi/api/crypto-currencies";
  const fiatUrl = "https://sofineer.com/kttoapi/api/fiat-currencies";
  const conversionUrl =
    "https://sofineer.com/kttoapi/api/convert-crypto-to-fiat";
  const conversionUrlfiatTocripto =
    "https://sofineer.com/kttoapi/api/convert-fiat-to-crypto";
  const Urldata = "https://sofineer.com/kttoapi/api/buyselldata";

  const fiatLogos = {
    USD: "/kittrow/images/currency/usd_90681e5a82.svg",
    EUR: "/kittrow/images/currency/eur_2fb3ea3cae.svg",
  };

  const allowedFiats = Object.keys(fiatLogos);
  const navigate = useNavigate();

  // Initialize `isFiatToCrypto` from URL parameter `conversionType`
  useEffect(() => {
    if (conversionType === "fiat") {
      setIsFiatToCrypto(true); // Set to fiat to crypto if conversionType is 'fiat'
    }
  }, [conversionType]);

  useEffect(() => {
    fetchCryptocurrencies(cryptoSymbol || "BTC");
    fetchFiatCurrencies(fiatSymbol || "USD");
  }, [cryptoSymbol, fiatSymbol]);

  useEffect(() => {
    if (selectedCrypto && selectedFiat) {
      updateConvertedAmount();
    }
  }, [selectedCrypto, selectedFiat, cryptoAmount, fiatAmount]);

  const fetchCryptocurrencies = async (defaultCrypto) => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(cryptoApiUrl);
      // Filter the cryptocurrencies based on the symbols you want
      const filteredCryptos = response.data.filter((coin) =>
        ["BTC", "USDT", "ETH", "USDC"].includes(coin.symbol)
      );

      // Set the filtered cryptocurrencies
      setCryptocurrencies(filteredCryptos);

      // Find the selected crypto from the filtered list
      const crypto = filteredCryptos.find(
        (coin) => coin.symbol === defaultCrypto
      );
      if (crypto) setSelectedCrypto(crypto);
    } catch (error) {
      console.error("Error fetching cryptocurrencies:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFiatCurrencies = async (defaultFiat) => {
    setLoading(true);
    try {
      const response = await axios.get(fiatUrl);
      const filteredFiats = response.data.filter((fiat) =>
        allowedFiats.includes(fiat.symbol)
      );
      setFiatCurrencies(filteredFiats);
      const fiat = filteredFiats.find((fiat) => fiat.symbol === defaultFiat);
      if (fiat) setSelectedFiat(fiat);
    } catch (error) {
      setError("Error fetching fiat currencies. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleCryptoChange = (selectedOption) => {
    setSelectedCrypto(selectedOption);
  };

  const handleFiatChange = (selectedOption) => {
    setSelectedFiat(selectedOption);
  };

  const handleAmountChange = (e) => {
    const amount = e.target.value;
    if (isFiatToCrypto) {
      setFiatAmount(amount);
    } else {
      setCryptoAmount(amount);
    }
  };

  const handleSwapClick = () => {
    setIsFiatToCrypto(!isFiatToCrypto); // Toggle between fiat to crypto and crypto to fiat
  };

  const updateConvertedAmount = async () => {
    setLoadingConversion(true);
    try {
      let response;
      if (isFiatToCrypto) {
        response = await axios.post(conversionUrlfiatTocripto, {
          fiatSymbol: selectedFiat.symbol,
          cryptoSymbol: selectedCrypto.symbol,
          amount: fiatAmount,
        });
        setConvertedAmount(response.data.convertedAmount.toFixed(6));
        setCryptoAmount(response.data.convertedAmount.toFixed(6));
      } else {
        response = await axios.post(conversionUrl, {
          cryptoSymbol: selectedCrypto.symbol,
          fiatSymbol: selectedFiat.symbol,
          amount: cryptoAmount,
        });
        setConvertedAmount(response.data.convertedAmount.toFixed(2));
      }
    } catch (error) {
      console.error("Conversion error:", error);
      // setError('Error converting currency. Please try again later.');
    } finally {
      setLoadingConversion(false);
    }
  };

  const formatOptionLabel = ({ logo, symbol }) => {
    const logoSrc = fiatLogos[symbol] || logo; // Use logo from fiatLogos for fiat currencies
    return (
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={logoSrc}
          alt={`${symbol} logo`}
          style={{ width: "20px", height: "20px", marginRight: "8px" }}
        />
        <span>{symbol.toUpperCase()}</span>
      </div>
    );
  };

  //validation
  const validateWalletAddress = (walletAddress) => {
    // Bitcoin address regex: Starts with 1 or 3, followed by 25-34 base58 characters
    const bitcoinRegex = /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/;

    // Ethereum address regex: Starts with "0x" followed by exactly 40 hexadecimal characters (a-fA-F0-9)
    const ethereumRegex = /^0x[a-fA-F0-9]{40}$/;

    // Litecoin address regex: Starts with "L" and followed by 26-33 base58 characters
    const litecoinRegex = /^[L][a-km-zA-HJ-NP-Z1-9]{26,33}$/;

    // Ripple address regex: Starts with "r" and followed by 25-35 alphanumeric characters
    const rippleRegex = /^r[a-zA-Z0-9]{25,35}$/;

    // Check if the address matches any of the above formats
    if (bitcoinRegex.test(walletAddress)) {
      return "Valid Bitcoin wallet address.";
    } else if (ethereumRegex.test(walletAddress)) {
      return "Valid Ethereum wallet address.";
    } else if (litecoinRegex.test(walletAddress)) {
      return "Valid Litecoin wallet address.";
    } else if (rippleRegex.test(walletAddress)) {
      return "Valid Ripple wallet address.";
    } else {
      return "Invalid wallet address."; // All other addresses are considered invalid
    }
  };

  const handleConfirmExchange = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to confirm an exchange..");
      setTimeout(() => {
        setError(""); // Clear the error after 3 seconds
      }, 3000);
      return;
    }
    const validationMessage = validateWalletAddress(walletAddress);
    setRecipientValidationMessage(validationMessage);
    setShowRecipientValidationMessage(true);

    if (validationMessage.includes("Invalid")) {
      setError("Please enter a valid wallet address.");
      setTimeout(() => {
        setError(""); // Clear the error after 3 seconds
      }, 3000);
      return;
    }

    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    // Determine the type of conversion
    const conversionTypeText = isFiatToCrypto ? "buy" : "sell";

    // Prepare the data to send to the backend
    const exchangeData = {
      transactionType: conversionTypeText, // 'buy' or 'sell'
      cryptoName: selectedCrypto.symbol, // Cryptocurrency symbol
      currencyName: selectedFiat.symbol, // Fiat currency symbol
      cryptoAmount: isFiatToCrypto ? fiatAmount : cryptoAmount, // Amount in crypto or fiat
      convertedAmount: convertedAmount, // Converted amount
      walletAddress: walletAddress || null, // Wallet address, if provided
    };

    try {
      // Make the API request to store the exchange data
      const response = await axios.post(Urldata, exchangeData, { headers });
      console.log("API Response:", response); // Log the full response for debugging

      if (response.status === 201) {
        const { transactionId, userEmail, transaction_type, criptoname, currencyname, crypto_amount, converted_amount, wallet_address } = response.data;

        // Navigate to the new page with transactionId and userEmail passed via state
        navigate("/Proof", {
          state: { transactionId, userEmail, transaction_type, criptoname, currencyname, crypto_amount, converted_amount, wallet_address },
        });
      } else {
        setError(response.data.error || "An unknown error occurred.");
        setSuccess(""); // Clear any previous success message
      }
    } catch (error) {
      console.error("Error saving transaction data:", error);
      setError("An error occurred while processing the transaction.");
      setSuccess(""); // Clear success message if there's an error
    }
  };

  return (
    <div className="container pt-3">
      <div
        className="form-row d-flex flex-column justify-content-center align-items-center"
        id="secExc"
      >
        {loading && <p>Loading data...</p>}

        <div className="col-md-7" id="exch" >
          <div className="cryptoContainer swap-container">
            <input
              type="number"
              className="cryptoAmount form-control"
              placeholder="0"
              value={isFiatToCrypto ? fiatAmount : cryptoAmount}
              onChange={handleAmountChange}
            />
            <Select
              className="cryptoSelect"
              options={
                isFiatToCrypto
                  ? fiatCurrencies.map((fiat) => ({
                      value: fiat.symbol,
                      price: fiat.price,
                      logo: fiatLogos[fiat.symbol],
                      symbol: fiat.symbol,
                    }))
                  : cryptocurrencies.map((coin) => ({
                      value: coin.symbol,
                      price: coin.price,
                      logo: coin.logo,
                      symbol: coin.symbol,
                    }))
              }
              onChange={isFiatToCrypto ? handleFiatChange : handleCryptoChange}
              formatOptionLabel={formatOptionLabel}
              value={isFiatToCrypto ? selectedFiat : selectedCrypto}
              styles={{
                option: (provided) => ({
                  ...provided,
                  color: "black", // Text color of the dropdown options
                }),
                singleValue: (provided) => ({
                  ...provided,
                  color: "black", // Text color of the selected value
                }),
              }}
            />
          </div>
          <div className="exchange-rate-section mt-3">
            {cryptoAmount &&
              convertedAmount &&
              selectedCrypto &&
              selectedFiat && (
                <p className="crypto-amount-text" id="excid">
                  <span>No hidden fees </span>
                  <br />
                  <span>Expected rate </span>
                  {isFiatToCrypto ? fiatAmount : cryptoAmount}{" "}
                  {isFiatToCrypto
                    ? selectedFiat.symbol.toUpperCase()
                    : selectedCrypto.symbol.toUpperCase()}{" "}
                  ~ {convertedAmount}{" "}
                  {isFiatToCrypto
                    ? selectedCrypto.symbol.toUpperCase()
                    : selectedFiat.symbol.toUpperCase()}
                </p>
              )}
          </div>
          <div className="swapr-m">
            <i
              className="fas fa-exchange-alt swap-icon"
              onClick={handleSwapClick}
            ></i>
          </div>

          <div className="currencyContainer swap-container mt-3">
            <input
              type="number"
              className="currencyAmount form-control"
              placeholder="0"
              value={isFiatToCrypto ? cryptoAmount : convertedAmount}
              readOnly
            />
            {loadingConversion && <div className="spinner">Loading...</div>}
            <Select
              className="fiatSelect"
              options={
                isFiatToCrypto
                  ? cryptocurrencies.map((coin) => ({
                      value: coin.symbol,
                      price: coin.price,
                      logo: coin.logo,
                      symbol: coin.symbol,
                    }))
                  : fiatCurrencies.map((fiat) => ({
                      value: fiat.symbol,
                      price: fiat.price,
                      logo: fiatLogos[fiat.symbol],
                      symbol: fiat.symbol,
                    }))
              }
              onChange={isFiatToCrypto ? handleCryptoChange : handleFiatChange}
              formatOptionLabel={formatOptionLabel}
              value={isFiatToCrypto ? selectedCrypto : selectedFiat}
            />
          </div>

          <div className="swap-container mt-3">
            <input
              type="text"
              className="Walletaddress form-control"
              placeholder="Enter your wallet address"
              name="Walletaddress"
              required
              value={walletAddress} // Bind wallet address state
              onChange={(e) => setWalletAddress(e.target.value)} // Update wallet address state on change
            />
          </div>
          <div id="exadmin" >
          <AdminBankinfo
              fiatSymbol={selectedFiat?.symbol}
              // Pass trasiction Type here
              current_transactionType={transactionType} 
            />
          </div>
          {error && (
            <div className="alert alert-danger text-center mt-3">{error}</div>
          )}
          {success && (
            <div className="alert alert-success text-center mt-3">
              {success}
            </div>
          )}
          <button
            className="bg-white button"
            id="btns-frms"
            onClick={handleConfirmExchange}
            disabled={loadingConversion} // Disable button while conversion is in progress
          >
            Confirm Exchange
          </button>
        </div>
      </div>
    </div>
  );
};

export default Exchange;
