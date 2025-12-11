import React, { useState, useEffect, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './CryptoConverter.css';

const CryptoConverter = () => {
  const [bsCryptoData, setBsCryptoData] = useState([]);
  const [bsFiatData, setBsFiatData] = useState([]);
  const [bsCryptoSell, setBsCryptoSell] = useState('');
  const [bsCryptoBuy, setBsCryptoBuy] = useState('');
  const [bsCurrencySell, setBsCurrencySell] = useState('');
  const [bsCurrencyBuy, setBsCurrencyBuy] = useState('');
  const [bsCryptoAmountSell, setBsCryptoAmountSell] = useState(1);
  const [bsCryptoAmountBuy, setBsCryptoAmountBuy] = useState(1500); // Default amount for buy
  const [bsConvertedAmountSell, setBsConvertedAmountSell] = useState('');
  const [bsConvertedAmountBuy, setBsConvertedAmountBuy] = useState('');
  const [bsLoading, setBsLoading] = useState(false);
  const [bsActiveTab, setBsActiveTab] = useState('buy');
  const [bsRecipientWallet, setBsRecipientWallet] = useState(''); // State for recipient wallet

  const bsCryptoUrl = 'https://sofineer.com/kttoapi/api/cryptos';
  const bsCurrencyUrl = 'https://sofineer.com/kttoapi/api/fiats';
  const bsConversionCryptoToFiatUrl = 'https://sofineer.com/kttoapi/api/convert';
  const bsConversionFiatToCryptoUrl = 'https://sofineer.com/kttoapi/api/convertfiat';

  const fetchBsData = async () => {
    try {
      const [cryptoResponse, fiatResponse] = await Promise.all([fetch(bsCryptoUrl), fetch(bsCurrencyUrl)]);
      const cryptoData = await cryptoResponse.json();
      const fiatData = await fiatResponse.json();

      setBsCryptoData(cryptoData);
      setBsFiatData(fiatData);

      const defaultCryptoId = cryptoData[0]?.id;
      const defaultCurrencyId = fiatData.find(fiat => fiat.symbol === 'USD')?.id || fiatData[0]?.id;

      setBsCryptoSell(defaultCryptoId);
      setBsCryptoBuy(defaultCryptoId);
      setBsCurrencySell(defaultCurrencyId);
      setBsCurrencyBuy(defaultCurrencyId);

      bsUpdateConversion(true, 1, defaultCryptoId, defaultCurrencyId);
      bsUpdateConversion(false, 1500, defaultCryptoId, defaultCurrencyId);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const bsUpdateConversion = useCallback(
    async (isSell, amount, cryptoId, currencyId) => {
      setBsLoading(true);

      const selectedCryptoId = cryptoId || (isSell ? bsCryptoSell : bsCryptoBuy);
      const selectedCurrencyId = currencyId || (isSell ? bsCurrencySell : bsCurrencyBuy);
      const conversionUrl = isSell ? bsConversionCryptoToFiatUrl : bsConversionFiatToCryptoUrl;
      const setConvertedAmount = isSell ? setBsConvertedAmountSell : setBsConvertedAmountBuy;

      if (!selectedCryptoId || !selectedCurrencyId || isNaN(amount) || amount <= 0) {
        setBsLoading(false);
        return;
      }

      try {
        const response = await fetch(conversionUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cryptoId: selectedCryptoId,
            amount,
            currencyId: selectedCurrencyId,
            isCryptoToCurrency: isSell
          })
        });
        const data = await response.json();
        setBsLoading(false);

        if (data.convertedAmount) {
          const cryptoSymbol = bsCryptoData.find(c => c.id === selectedCryptoId)?.symbol || '';
          setConvertedAmount(
            isSell
              ? `${data.currencySymbol || ''} ${data.convertedAmount}`
              : `${data.convertedAmount} ${cryptoSymbol}`
          );
        } else {
          setConvertedAmount('Conversion failed. Check inputs.');
        }
      } catch (error) {
        setConvertedAmount('Conversion error.');
        setBsLoading(false);
        console.error('Conversion error:', error);
      }
    },
    [bsCryptoData, bsCryptoSell, bsCryptoBuy, bsCurrencySell, bsCurrencyBuy]
  );

  useEffect(() => {
    fetchBsData();
  }, []);

  const handleBsTabClick = (tab) => {
    setBsActiveTab(tab);
    if (tab === 'sell') {
      bsUpdateConversion(true, bsCryptoAmountSell);
    } else {
      bsUpdateConversion(false, bsCryptoAmountBuy);
    }
  };

  // Function to handle Confirm button click and show alert
  const handleConfirmClick = () => {
    const isSellTransaction = bsActiveTab === 'sell'; // Determine if it's a 'sell' transaction or 'buy'
    
    // Structure the transaction data based on the selected tab
    const transactionData = isSellTransaction
      ? {
          transactionType: 'sell',
          cryptoName: `${bsCryptoData.find((c) => c.id === bsCryptoSell)?.name || ''} (${bsCryptoSell})`,
          cryptoAmount: bsCryptoAmountSell,
          currencyName: `${bsFiatData.find((f) => f.id === bsCurrencySell)?.name || ''} (${bsCurrencySell})`,
          convertedAmount: bsConvertedAmountSell,
          walletAddress: bsRecipientWallet, // Assuming bsRecipientWallet is for both sell and buy
        }
      : {
          transactionType: 'buy',
          cryptoName: `${bsCryptoData.find((c) => c.id === bsCryptoBuy)?.name || ''} (${bsCryptoBuy})`,
          cryptoAmount: bsCryptoAmountBuy,
          currencyName: `${bsFiatData.find((f) => f.id === bsCurrencyBuy)?.name || ''} (${bsCurrencyBuy})`,
          convertedAmount: bsConvertedAmountBuy,
          walletAddress: bsRecipientWallet, // Assuming bsRecipientWallet is for both sell and buy
        };
  
    // Show the alert with the structured transaction data
    alert(
      `${transactionData.transactionType.toUpperCase()} ${transactionData.cryptoAmount} ${transactionData.cryptoName} for ${transactionData.convertedAmount} in ${transactionData.currencyName}. \nRecipient Wallet: ${transactionData.walletAddress}`
    );
  };
  
  
  

  return (
    <div className="bs-converter-container mb-5 mt-5">
      <div className="bs-tabs m-3">
        <div
          className={`bs-tab ${bsActiveTab === 'sell' ? 'active' : ''}`}
          onClick={() => handleBsTabClick('sell')}
        >
          Sell
        </div>
        <div
          className={`bs-tab ${bsActiveTab === 'buy' ? 'active' : ''}`}
          onClick={() => handleBsTabClick('buy')}
        >
          Buy
        </div>
      </div>

      {bsActiveTab === 'sell' && (
        <div className="bs-tab-content active p-3">
          <label htmlFor="bsCurrencySell">Select Currency:</label>
          <select
            id="bsCurrencySell"
            value={bsCurrencySell}
            onChange={(e) => {
              setBsCurrencySell(e.target.value);
              bsUpdateConversion(true, bsCryptoAmountSell, bsCryptoSell, e.target.value);
            }}
            className="bs-select form-control"
          >
            {bsFiatData.map((fiat) => (
              <option key={fiat.id} value={fiat.id}>
                {fiat.name} ({fiat.symbol})
              </option>
            ))}
          </select>

          <label htmlFor="bsCryptoAmountSell">Enter Amount in Crypto:</label>
          <input
            type="number"
            id="bsCryptoAmountSell"
            value={bsCryptoAmountSell}
            onChange={(e) => {
              setBsCryptoAmountSell(e.target.value);
              bsUpdateConversion(true, e.target.value);
            }}
            className="bs-input form-control"
          />

          <label htmlFor="bsCryptoSell">Select Cryptocurrency:</label>
          <select
            id="bsCryptoSell"
            value={bsCryptoSell}
            onChange={(e) => {
              setBsCryptoSell(e.target.value);
              bsUpdateConversion(true, bsCryptoAmountSell, e.target.value, bsCurrencySell);
            }}
            className="bs-select form-control"
          >
            {bsCryptoData.map((crypto) => (
              <option key={crypto.id} value={crypto.id}>
                {crypto.name} ({crypto.symbol})
              </option>
            ))}
          </select>

          <label htmlFor="bsConvertedAmountSell">Converted Amount:</label>
          <input
            type="text"
            id="bsConvertedAmountSell"
            value={bsLoading ? 'Loading...' : bsConvertedAmountSell || ''}
            readOnly
            className="bs-input form-control"
          />
          <label htmlFor="bsRecipientWallet">Recipient Wallet:</label>
          <input
            type="text"
            placeholder="Wallet address"
            value={bsRecipientWallet}
            onChange={(e) => setBsRecipientWallet(e.target.value)}
            className="bs-input form-control"
          />

          <div className="d-grid gap-2 mt-2">
            <button className="btn btn-primary bs-confirm-button" type="button" onClick={handleConfirmClick}>
              Confirm
            </button>
          </div>
        </div>
      )}

      {bsActiveTab === 'buy' && (
        <div className="bs-tab-content active p-3">
          <label htmlFor="bsCurrencyBuy">Select Currency:</label>
          <select
            id="bsCurrencyBuy"
            value={bsCurrencyBuy}
            onChange={(e) => {
              setBsCurrencyBuy(e.target.value);
              bsUpdateConversion(false, bsCryptoAmountBuy, bsCryptoBuy, e.target.value);
            }}
            className="bs-select form-control"
          >
            {bsFiatData.map((fiat) => (
              <option key={fiat.id} value={fiat.id}>
                {fiat.name} ({fiat.symbol})
              </option>
            ))}
          </select>

          <label htmlFor="bsCryptoAmountBuy">Enter Amount in Fiat:</label>
          <input
            type="number"
            id="bsCryptoAmountBuy"
            value={bsCryptoAmountBuy}
            onChange={(e) => {
              setBsCryptoAmountBuy(e.target.value);
              bsUpdateConversion(false, e.target.value);
            }}
            className="bs-input form-control"
          />

          <label htmlFor="bsCryptoBuy">Select Cryptocurrency:</label>
          <select
            id="bsCryptoBuy"
            value={bsCryptoBuy}
            onChange={(e) => {
              setBsCryptoBuy(e.target.value);
              bsUpdateConversion(false, bsCryptoAmountBuy, e.target.value, bsCurrencyBuy);
            }}
            className="bs-select form-control"
          >
            {bsCryptoData.map((crypto) => (
              <option key={crypto.id} value={crypto.id}>
                {crypto.name} ({crypto.symbol})
              </option>
            ))}
          </select>

          <label htmlFor="bsConvertedAmountBuy">Converted Amount:</label>
          <input
            type="text"
            id="bsConvertedAmountBuy"
            value={bsLoading ? 'Loading...' : bsConvertedAmountBuy || ''}
            readOnly
            className="bs-input form-control"
          />
          <label htmlFor="bsRecipientWallet">Recipient Wallet:</label>
          <input
            type="text"
            placeholder="Wallet address"
            value={bsRecipientWallet}
            onChange={(e) => setBsRecipientWallet(e.target.value)}
            className="bs-input form-control"
          />

          <div className="d-grid gap-2 mt-2">
            <button className="btn btn-primary bs-confirm-button" type="button" onClick={handleConfirmClick}>
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CryptoConverter;
