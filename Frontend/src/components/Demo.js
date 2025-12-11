import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Select from 'react-select';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './CryptoRateSwapper.css';
import './Allcommon.css';    

const Demo = () => {
    const [cryptocurrencies, setCryptocurrencies] = useState([]);
    const [selectedCrypto, setSelectedCrypto] = useState(null);
    const [selectedCurrency, setSelectedCurrency] = useState(null);
    const [cryptoAmount, setCryptoAmount] = useState('0.01'); // Default value
    const [convertedAmount, setConvertedAmount] = useState('');
    const [exchangeRate, setExchangeRate] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const cryptoApiUrl = 'https://sofineer.com/kttoapi/api/cryptocurrencies';

    const navigate = useNavigate(); // Initialize useNavigate

    useEffect(() => {
        fetchCryptocurrencies();
    }, []);

    useEffect(() => {
        if (selectedCrypto && selectedCurrency) {
            updateExchangeRate();
            updateConvertedAmount(selectedCrypto, selectedCurrency, cryptoAmount);
        }
    }, [selectedCrypto, selectedCurrency, cryptoAmount]);

    const fetchCryptocurrencies = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(cryptoApiUrl);
            setCryptocurrencies(response.data);

            const bitcoin = response.data.find(coin => coin.symbol === 'BTC');
            const secondCrypto = response.data[1]; // Select the second cryptocurrency

            if (bitcoin) {
                setSelectedCrypto(bitcoin);
            }
            if (secondCrypto) {
                setSelectedCurrency(secondCrypto); // Set second crypto as default
            }
        } catch (error) {
            setError('Error fetching cryptocurrencies. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const handleCryptoChange = (selectedOption) => {
        setSelectedCurrency(selectedOption);
        updateConvertedAmount(selectedCrypto, selectedOption, cryptoAmount);
    };

    const handleAmountChange = (e) => {
        const amount = e.target.value;
        setCryptoAmount(amount);
    };

    const updateConvertedAmount = (fromCrypto, toCrypto, amount) => {
        if (fromCrypto && toCrypto && amount) {
            const fromRate = fromCrypto.price || 1; // Fallback to 1
            const toRate = toCrypto.price || 1; // Fallback to 1
            const convertedValue = (amount * fromRate / toRate).toFixed(6);
            setConvertedAmount(convertedValue);
        } else {
            setConvertedAmount('');
        }
    };

    const updateExchangeRate = () => {
        if (selectedCrypto && selectedCurrency) {
            const fromRate = selectedCrypto.price || 1; // Fallback to 1
            const toRate = selectedCurrency.price || 1; // Fallback to 1
            const rate = (fromRate / toRate).toFixed(6);
            setExchangeRate(`1 ${selectedCrypto.symbol ? selectedCrypto.symbol.toUpperCase() : ''} ~ ${rate} ${selectedCurrency.symbol ? selectedCurrency.symbol.toUpperCase() : ''}`);
        } else {
            setExchangeRate('');
        }
    };

    const handleSwap = () => {
        const temp = selectedCrypto;
        setSelectedCrypto(selectedCurrency);
        setSelectedCurrency(temp);
        setCryptoAmount('0.01'); // Reset to default value
        setConvertedAmount('');
    };

    const handleExchangeClick = () => {
        const from = selectedCrypto.symbol;
        const amount = cryptoAmount;
        const to = selectedCurrency.symbol;
        const fromPrice = selectedCrypto.price;
        const toPrice = selectedCurrency.price;
        navigate(`/exchange/${from}/${amount}/${to}/${fromPrice}/${toPrice}`);
    };

    const formatCryptoOptionLabel = ({ logo, symbol }) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src={logo} alt={`${symbol ? symbol : 'crypto'} logo`} style={{ width: '20px', height: '20px', marginRight: '8px' }} />
            <span>{symbol ? symbol.toUpperCase() : 'N/A'}</span> {/* Handle undefined symbol */}
        </div>
    );

    return (
        <div className="container pt-3">
            {loading && <p>Loading data...</p>}
            {error && <p className="text-danger">{error}</p>}
            <div className="form-row align-items-center">
                <div className="cryptoContainer swap-container col-auto">
                    <input
                        type="number"
                        className="cryptoAmount form-control"
                        placeholder="0"
                        value={cryptoAmount}
                        onChange={handleAmountChange}
                    />
                    <Select
                        className="cryptoSelect"
                        options={cryptocurrencies.map(coin => ({
                            value: coin.symbol,
                            price: coin.price,
                            logo: coin.logo,
                            symbol: coin.symbol // Ensure symbol is included
                        }))}
                        onChange={(option) => {
                            setSelectedCrypto(option);
                            updateConvertedAmount(option, selectedCurrency, cryptoAmount);
                        }}
                        formatOptionLabel={formatCryptoOptionLabel}
                        value={selectedCrypto}
                        styles={{
        option: (provided) => ({
            ...provided,
            color: 'black', // Text color of the dropdown options
        }),
        singleValue: (provided) => ({
            ...provided,
            color: 'black', // Text color of the selected value
        }),
        
    }}
                    />
                </div>
                <i className="fas fa-exchange-alt swap-icon" onClick={handleSwap}></i>
                <div className="currencyContainer swap-container col-auto">
                    <input
                        type="number"
                        className="currencyAmount form-control"
                        placeholder="0"
                        value={convertedAmount}
                        readOnly
                    />
                    <Select
                        className="countryCurrency"
                        options={cryptocurrencies.map(coin => ({
                            value: coin.symbol,
                            price: coin.price,
                            logo: coin.logo,
                            symbol: coin.symbol // Ensure symbol is included
                        }))}
                        onChange={handleCryptoChange}
                        formatOptionLabel={formatCryptoOptionLabel}
                        value={selectedCurrency}
                        styles={{
        option: (provided) => ({
            ...provided,
            color: 'black', // Text color of the dropdown options
        }),
        singleValue: (provided) => ({
            ...provided,
            color: 'black', // Text color of the selected value
        }),
        
    }}
                        
                    />
                </div> 
                <a className="button sig-orange tmd" onClick={handleExchangeClick}> Exchange </a>
                {/* <a  href="#" className="button sig-orange tmd"> Exchange </a> */}

            </div>

            <div className="exchange-rate-section mt-3">
                {exchangeRate && (
                    <p className="exchange-rate-text">
                        {exchangeRate}
                    </p>
                )}
                {cryptoAmount && convertedAmount && selectedCrypto && selectedCurrency && (
                    <p className="crypto-amount-text">
                        <span className="p-2">Expected rate </span>
                        {cryptoAmount} {selectedCrypto.symbol ? selectedCrypto.symbol.toUpperCase() : ''} ~ {convertedAmount} {selectedCurrency.symbol ? selectedCurrency.symbol.toUpperCase() : ''}  
                    </p>
                )}
            </div>
        </div>
    );
};

export default Demo;
