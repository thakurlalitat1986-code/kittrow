import React, { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import { useNavigate } from "react-router-dom";
import "./CryptoRateSwapper.css";

const OrderTwo = () => {
  const [cryptocurrencies, setCryptocurrencies] = useState([]);
  const [fiatCurrencies, setFiatCurrencies] = useState([]);
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [selectedFiat, setSelectedFiat] = useState(null);
  const [cryptoAmount, setCryptoAmount] = useState("1");
  const [fiatAmount, setFiatAmount] = useState("1500");
  const [convertedAmount, setConvertedAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingConversion, setLoadingConversion] = useState(false);
  const [error, setError] = useState("");
  const [isFiatToCrypto, setIsFiatToCrypto] = useState(false);

  const cryptoApiUrl = "https://sofineer.com/kttoapi/api/crypto-currencies";
  const fiatUrl = "https://sofineer.com/kttoapi/api/fiat-currencies";
  const conversionUrl =
    "https://sofineer.com/kttoapi/api/convert-crypto-to-fiat";
  const conversionUrlfiatTocripto =
    "https://sofineer.com/kttoapi/api/convert-fiat-to-crypto";

  const fiatLogos = {
    USD: "/kittrow/images/currency/usd_90681e5a82.svg",
    EUR: "/kittrow/images/currency/eur_2fb3ea3cae.svg",
  };

  const allowedFiats = Object.keys(fiatLogos);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCryptocurrencies();
    fetchFiatCurrencies();
  }, []);

  useEffect(() => {
    if (selectedCrypto && selectedFiat) {
      updateConvertedAmount();
    }
  }, [selectedCrypto, selectedFiat, cryptoAmount, fiatAmount]);

  useEffect(() => {
    const urlPath = window.location.pathname;
    console.log("URL Path:", urlPath); // Debug URL
    
    const regex = /\/pair\/([^\/]+)\/([^\/]+)\/([^\/]+)\/([^\/]+)/;
    const match = urlPath.match(regex);

    if (match && match.length === 5) {
      const [_, Symbolfrom, GetNewvalue, Symbolto, Echangtype] = match;
      console.log("Parsed Values:", { Symbolfrom, GetNewvalue, Symbolto, Echangtype }); // Debug parsed values

      if (Echangtype === "fiat") {
        setIsFiatToCrypto(true);
        setFiatAmount(GetNewvalue);

        const fiatMatch = fiatCurrencies.find(fiat => fiat.symbol === Symbolfrom);
        const cryptoMatch = cryptocurrencies.find(crypto => crypto.symbol === Symbolto);

        if (fiatMatch) setSelectedFiat(fiatMatch);
        if (cryptoMatch) setSelectedCrypto(cryptoMatch);
      } else {
        setIsFiatToCrypto(false);
        setCryptoAmount(GetNewvalue);

        const fiatMatch = fiatCurrencies.find(fiat => fiat.symbol === Symbolto);
        const cryptoMatch = cryptocurrencies.find(crypto => crypto.symbol === Symbolfrom);

        if (fiatMatch) setSelectedFiat(fiatMatch);
        if (cryptoMatch) setSelectedCrypto(cryptoMatch);
      }
    } else {
      console.log("No match found for URL path.");
    }
  }, [fiatCurrencies, cryptocurrencies]);

  const fetchCryptocurrencies = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(cryptoApiUrl);
      const coinsWithIds = response.data
        .filter((coin) => ["BTC", "USDT", "ETH", "USDC"].includes(coin.symbol))
        .map((coin) => ({ ...coin, id: coin.id }));

      setCryptocurrencies(coinsWithIds);

      const bitcoin = coinsWithIds.find((coin) => coin.symbol === "BTC");
      if (bitcoin) {
        setSelectedCrypto(bitcoin);
      }
    } catch (error) {
      setError("Error fetching cryptocurrencies. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const fetchFiatCurrencies = async () => {
    setLoading(true);
    try {
      const response = await axios.get(fiatUrl);
      const filteredFiats = response.data.filter((fiat) =>
        allowedFiats.includes(fiat.symbol)
      );

      const fiatOptionsWithIds = filteredFiats.map((fiat) => ({
        ...fiat,
        id: fiat.id,
        logo: fiatLogos[fiat.symbol],
      }));

      setFiatCurrencies(fiatOptionsWithIds);

      const usd = fiatOptionsWithIds.find((fiat) => fiat.symbol === "USD");
      if (usd) {
        setSelectedFiat(usd);
      } else {
        setSelectedFiat(fiatOptionsWithIds[0]);
      }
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
    setIsFiatToCrypto(!isFiatToCrypto);
  };

  const handleOrderClick = () => {
    const from = selectedCrypto.symbol;
    const amount = isFiatToCrypto ? fiatAmount : cryptoAmount;
    const to = selectedFiat.symbol;
    const amountType = isFiatToCrypto ? "fiat" : "crypto";

    navigate(`/exchange/${from}/${amount}/${to}/${amountType}`);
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

        if (response.data && response.data.convertedAmount) {
          const convertedCryptoAmount =
            response.data.convertedAmount.toFixed(6);
          setConvertedAmount(convertedCryptoAmount);
          setCryptoAmount(convertedCryptoAmount);
        } else {
          setError("Invalid response from server.");
        }
      } else {
        response = await axios.post(conversionUrl, {
          cryptoSymbol: selectedCrypto.symbol,
          fiatSymbol: selectedFiat.symbol,
          amount: cryptoAmount,
        });

        if (response.data && response.data.convertedAmount) {
          setConvertedAmount(response.data.convertedAmount.toFixed(2));
        } else {
          setError("Invalid response from server.");
        }
      }
    } catch (error) {
      console.error("Conversion error:", error);
      setError("Error converting currency. Please try again later.");
    } finally {
      setLoadingConversion(false);
    }
  };

  const formatCryptoOptionLabel = ({ logo, symbol }) => (
    <div style={{ display: "flex", alignItems: "center" }}>
      <img
        src={logo}
        alt={`${symbol} logo`}
        style={{ width: "20px", height: "20px", marginRight: "8px" }}
      />
      <span>{symbol.toUpperCase()}</span>
    </div>
  );

  return (
    <div className="container pt-3" id="bsll">
      {loading && <p>Loading data...</p>}
      <div className="form-row align-items-center">
        <div className="cryptoContainer swap-container col-auto">
          <input
            type="number"
            className="cryptoAmount form-control"
            placeholder="0"
            value={isFiatToCrypto ? fiatAmount : cryptoAmount}
            onChange={handleAmountChange}
          />
          <Select
            className="cryptoSelect"
            options={isFiatToCrypto
              ? fiatCurrencies.map((fiat) => ({
                  value: fiat.symbol,
                  price: fiat.price,
                  logo: fiat.logo,
                  symbol: fiat.symbol,
                  id: fiat.id,
                }))
              : cryptocurrencies.map((coin) => ({
                  value: coin.symbol,
                  price: coin.price,
                  logo: coin.logo,
                  symbol: coin.symbol,
                  id: coin.id,
                }))}
            onChange={isFiatToCrypto ? handleFiatChange : handleCryptoChange}
            formatOptionLabel={formatCryptoOptionLabel}
            value={isFiatToCrypto ? selectedFiat : selectedCrypto}
            styles={{
              option: (provided) => ({
                ...provided,
                color: "black",
              }),
              singleValue: (provided) => ({
                ...provided,
                color: "black",
              }),
              control: (base) => ({
                ...base,
                minWidth: "90px",
              }),
            }}
          />
        </div>
        <i
          className="fas fa-exchange-alt swap-icon"
          onClick={handleSwapClick}
        ></i>

        <div className="currencyContainer swap-container col-auto">
          <input
            type="number"
            className="currencyAmount form-control"
            placeholder="0"
            value={isFiatToCrypto ? cryptoAmount : convertedAmount}
            readOnly
          />
          <Select
            className="fiatSelect"
            options={isFiatToCrypto
              ? cryptocurrencies.map((coin) => ({
                  value: coin.symbol,
                  price: coin.price,
                  logo: coin.logo,
                  symbol: coin.symbol,
                  id: coin.id,
                }))
              : fiatCurrencies.map((fiat) => ({
                  value: fiat.symbol,
                  price: fiat.price,
                  logo: fiat.logo,
                  symbol: fiat.symbol,
                  id: fiat.id,
                }))}
            onChange={isFiatToCrypto ? handleCryptoChange : handleFiatChange}
            formatOptionLabel={formatCryptoOptionLabel}
            value={isFiatToCrypto ? selectedCrypto : selectedFiat}
            styles={{
              control: (base) => ({
                ...base,
                minWidth: "90px",
              }),
            }}
          />
        </div>
        <a className="button sig-orange tmd" onClick={handleOrderClick}>
          {isFiatToCrypto ? "Buy" : "Sell"}
        </a>
      </div>

      <div className="exchange-rate-section mt-3">
        {cryptoAmount && convertedAmount && selectedCrypto && selectedFiat && (
          <p className="crypto-amount-text">
            <span className="p-2">No hidden fees </span>
            <br />
            <span className="p-2">Expected rate </span>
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
    </div>
  );
};

export default OrderTwo;
