import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import './DashboardExchange.css';

const DashboardExchange = () => {
    const [cryptocurrencies, setCryptocurrencies] = useState([]);
    const [selectedCrypto, setSelectedCrypto] = useState(null);
    const [selectedCurrency, setSelectedCurrency] = useState(null);
    const [walletAddress, setWalletAddress] = useState('');
    const [amountInput, setAmountInput] = useState(1); // Default to 1 unit
    const [fromPrice, setFromPrice] = useState(0);
    const [toPrice, setToPrice] = useState(0);
    const [convertedAmount, setConvertedAmount] = useState('0.000000');
    const [success, setSuccess] = useState("");
    const [error, setError] = useState(''); // To store error messages
    const [recipientValidationMessage, setRecipientValidationMessage] = useState(''); // Validation message
    const [showRecipientValidationMessage, setShowRecipientValidationMessage] = useState(false); // To show validation message

    const validateWalletAddress = (address) => {
        const bitcoinRegex = /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/; // Bitcoin regex
        const ethereumRegex = /^0x[a-fA-F0-9]{40}$/; // Ethereum regex

        if (bitcoinRegex.test(address)) {
            return 'Valid Bitcoin wallet address.';
        } else if (ethereumRegex.test(address)) {
            return 'Valid Ethereum wallet address.';
        } else {
            return 'Invalid wallet address.';
        }
    };

    useEffect(() => {
        const fetchCryptocurrencies = async () => {
            try {
                const response = await fetch('https://sofineer.com/kttoapi/api/cryptocurrencies');
                if (!response.ok) throw new Error('Failed to fetch cryptocurrencies');
                const data = await response.json();
                setCryptocurrencies(data);

                if (data.length > 0) {
                    const bitcoin = data.find((coin) => coin.symbol === 'BTC');
                    const defaultCurrency = data.find((coin) => coin.symbol !== 'BTC') || data[1];

                    if (bitcoin) {
                        setSelectedCrypto({
                            value: bitcoin.symbol,
                            price: bitcoin.price,
                            logo: bitcoin.logo,
                            symbol: bitcoin.symbol,
                        });
                        setFromPrice(bitcoin.price);
                    }

                    if (defaultCurrency) {
                        setSelectedCurrency({
                            value: defaultCurrency.symbol,
                            price: defaultCurrency.price,
                            logo: defaultCurrency.logo,
                            symbol: defaultCurrency.symbol,
                        });
                        setToPrice(defaultCurrency.price);
                    }
                }
            } catch (error) {
                console.error('Error fetching cryptocurrencies:', error.message);
                alert('Failed to load cryptocurrency data. Please try again later.');
            }
        };

        fetchCryptocurrencies();
    }, []);

    useEffect(() => {
        if (selectedCrypto && selectedCurrency) {
            setConvertedAmount(((amountInput * fromPrice) / toPrice).toFixed(6));
        }
    }, [amountInput, selectedCrypto, selectedCurrency, fromPrice, toPrice]);

    const handleCryptoChange = (option) => {
        setSelectedCrypto(option);
        setFromPrice(option.price);
    };

    const handleCurrencyChange = (option) => {
        setSelectedCurrency(option);
        setToPrice(option.price);
    };

    const handleSwap = () => {
        const temp = selectedCrypto;
        setSelectedCrypto(selectedCurrency);
        setSelectedCurrency(temp);
        setFromPrice(selectedCurrency.price);
        setToPrice(temp.price);
    };

    const handleConfirmExchange = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('You must be logged in to confirm an exchange.');
            return;
        }

        // Wallet Address Validation
        const validationMessage = validateWalletAddress(walletAddress);
        setRecipientValidationMessage(validationMessage);
        setShowRecipientValidationMessage(true);

        if (validationMessage.includes('Invalid')) {
            setError('Please enter a valid wallet address.');
            setTimeout(() => {
                setError(''); // Clear the error after 3 seconds
            }, 3000);
            return;
        }

        try {
            const response = await fetch('https://sofineer.com/kttoapi/api/exchange', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    wallet_address: walletAddress,
                    from_crypto: selectedCrypto.value,
                    to_crypto: selectedCurrency.value,
                    amount: amountInput,
                    converted_amount: convertedAmount,
                }),
            });

            if (response.ok) {
                const data = await response.json();
                setSuccess('Exchange confirmed successfully!');
                console.log('Exchange Response:', data);
                setTimeout(() => {
                    setSuccess('');
                }, 3000); // 3000 ms = 3 seconds
            } else {
                const errorText = await response.text();
                console.error('Error response:', errorText);
                alert(`Error: ${errorText}`);
            }
        } catch (error) {
            console.error('Error encountered:', error.message);
            alert('An error occurred while confirming the exchange.');
        }
    };

    return (
        <div className="col-md-6 exchngext">
            <div className="dashboard-exchange" id="excg">
            {error && <div className="alert alert-danger text-center">{error}</div>}
            {success && <div className="alert alert-success text-center">{success}</div>}

                <div className="dashboard-form">
                    <div className="cryptoContainer swap-container dsb">
                        <input
                            type="number"
                            className="cryptoAmount dsp"
                            placeholder="0"
                            value={amountInput}
                            onChange={(e) => setAmountInput(e.target.value)}
                        />
                        <Select
                            className="cryptoSelect"
                            options={cryptocurrencies.map((coin) => ({
                                value: coin.symbol,
                                price: coin.price,
                                symbol: coin.symbol,
                            }))}
                            value={selectedCrypto}
                            onChange={handleCryptoChange}
                            formatOptionLabel={({ symbol }) => (
                                <div style={{ display: 'flex', alignItems: 'center', color: '#ccc' }}>
                                    <span style={{ width: '20px', fontSize: '14px', height: '20px', marginRight: '8px', color: '#ccc' }}>
                                        {symbol ? symbol.toUpperCase() : 'N/A'}
                                    </span>
                                </div>
                            )}
                        />
                    </div>
                    <button className="swap-button dsb" onClick={handleSwap}>
                        <i className="fas fa-arrow-up"></i>
                        <i className="fas fa-arrow-down"></i>
                    </button>
                    <div className="currencyContainer swap-container dsb">
                        <input
                            type="number"
                            className="currencyAmount dsp"
                            placeholder="0"
                            value={convertedAmount}
                            readOnly
                        />
                        <Select
                            className="countryCurrency"
                            options={cryptocurrencies.map((coin) => ({
                                value: coin.symbol,
                                price: coin.price,
                                symbol: coin.symbol,
                            }))}
                            value={selectedCurrency}
                            onChange={handleCurrencyChange}
                            formatOptionLabel={({ symbol }) => (
                                <div style={{ display: 'flex', alignItems: 'center', color: '#ccc' }}>
                                    <span style={{ width: '20px', fontSize: '14px', height: '20px', marginRight: '8px', color: '#ccc' }}>
                                        {symbol ? symbol.toUpperCase() : 'N/A'}
                                    </span>
                                </div>
                            )}
                        />
                    </div>

                    <div className="fm-wrp">
                        <label className="fm-wrplbl"> Wallet Address</label>
                        <input
                            type="text"
                            placeholder="Enter the ETH payout address"
                            name="walletAddress dsp"
                            className="fm-cntl"
                            value={walletAddress}
                            onChange={(e) => setWalletAddress(e.target.value)}
                        />
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="exampleCheck1"
                        />
                        <label className="form-check-label" htmlFor="exampleCheck1">
                            I have read and agree to Kitrow
                        </label>
                    </div>

                    <div className="fm-wrp">
                        <button
                            type="button"
                            className="btn btn-primary conti"
                            onClick={handleConfirmExchange}
                        >
                            Confirm Exchange
                        </button>
                    </div>
                </div>
            </div>
            <div className='cnt-part'>
                <h3>Useful Tips to Know</h3>
                <h5>We will process your transaction even if you:</h5>
                <ul>
                    <li>Send a deposit in the wrong network, if this asset is supported by our service</li>
                    <li>Create a transaction with the wrong coin</li>
                    <li>Select an amount and then send a different one</li>
                    <li>Send more than one deposit for the same transaction</li>
                    <li>Send a deposit long after the exchange was created or completed</li>
                </ul>
                
                <h5>We will not be able to proceed with the transaction on the initial terms if you:</h5>
                <ul>
                    <li>Send a deposit for a fixed-rate exchange after the rate expires, provided the rate declines over this timeframe</li>
                    <li>Make a transaction using the wrong contract address</li>
                </ul>
                
                <h5>In these cases, we encourage you to contact our support team. The exchange can be continued from there, or alternatively, you are free to request a refund.</h5>
                
                <h5>How to Cancel an Exchange:</h5>  
                <ul>
                    <li> If you didn’t send any funds yet, there is no need to cancel the transaction; you can simply create a new one.</li>
                    <li>If you have already sent the funds for the exchange, immediately contact our support team for assistance.</li>
                </ul>
                    
                
            </div>
        </div>
    );
};

export default DashboardExchange;
