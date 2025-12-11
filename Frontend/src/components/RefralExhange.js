import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';  // Ensure this is added

const RefralExhange = () => {
  const [activeTab, setActiveTab] = useState('crypto');
  const [selectedCryptoFrom, setSelectedCryptoFrom] = useState('btc');  // Independent state for 'from' dropdown
  const [selectedCryptoTo, setSelectedCryptoTo] = useState('eth');  // Independent state for 'to' dropdown
  const [selectedFiatFrom, setSelectedFiatFrom] = useState('usd');  // Independent state for 'from' dropdown (fiat)
  const [selectedFiatTo, setSelectedFiatTo] = useState('btc');  // Independent state for 'to' dropdown (fiat)
  const [openDropdown, setOpenDropdown] = useState(null);  // Track which dropdown is open

  const handleTabChange = (tab) => setActiveTab(tab);

  const cryptoOptions = [
    { value: 'btc', label: 'BTC', icon: 'images/btcicon.svg' },
    { value: 'eth', label: 'ETH', icon: 'images/ethicon.svg' },
  ];

  const fiatOptions = [
    { value: 'usd', label: 'USD', icon: 'images/usdicon.svg' },
    { value: 'btc', label: 'BTC', icon: 'images/btcicon.svg' },
    { value: 'eth', label: 'ETH', icon: 'images/ethicon.svg' },
  ];

  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);  // Toggle dropdown visibility
  };

  return (
    <div className="col-md-6">
      <h4>Customize your button</h4>
      <ul className="nav nav-tabs" id="cryptoTabs" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${activeTab === 'crypto' ? 'active' : ''}`}
            onClick={() => handleTabChange('crypto')} id="crypto-tab"
            data-bs-toggle="tab" data-bs-target="#crypto"
            type="button" role="tab" aria-controls="crypto" aria-selected="true"
          >
            Crypto
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${activeTab === 'fiat' ? 'active' : ''}`}
            onClick={() => handleTabChange('fiat')}  id="fiat-tab"
            data-bs-toggle="tab" data-bs-target="#fiat"
            type="button" role="tab" aria-controls="fiat" aria-selected="false"
          >
            Fiat
          </button>
        </li>
      </ul>

      <div className="tab-content border p-3" id="cryptoTabsContent">
        {activeTab === 'crypto' && (
          <div>
            <div className="configurator__row">
              <div className="config-item mt-3">
                <label htmlFor="crypto-amount" className="form-label">
                  Default amount
                </label>
                <input
                  id="crypto-amount"
                  className="form-control"
                  type="text"
                  inputMode="decimal"
                  defaultValue="0.01"
                />
              </div>
              <div className="row">
                <div className="col-6">
                  <div className="custom-selector">
                    <label className="custom-selector__label">Default coin from</label>
                    <div className="dropdown">
                      <button
                        className="btn btn-light dropdown-toggle w-100"
                        type="button"
                        onClick={() => toggleDropdown('cryptoFrom')}
                      >
                        <img
                          src={cryptoOptions.find((opt) => opt.value === selectedCryptoFrom).icon}
                          alt={`${selectedCryptoFrom} icon`}
                          style={{ width: 20, marginRight: 8 }}
                        />
                        {cryptoOptions.find((opt) => opt.value === selectedCryptoFrom).label}
                      </button>
                      <ul className={`dropdown-menu w-100 ${openDropdown === 'cryptoFrom' ? 'show' : ''}`}>
                        {cryptoOptions.map((option) => (
                          <li key={option.value}>
                            <button
                              className="dropdown-item d-flex align-items-center"
                              onClick={() => {
                                setSelectedCryptoFrom(option.value);
                                setOpenDropdown(null);  // Close the dropdown after selection
                              }}
                            >
                              <img
                                src={option.icon}
                                alt={`${option.label} icon`}
                                style={{ width: 20, marginRight: 8 }}
                              />
                              {option.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="custom-selector">
                    <label className="custom-selector__label">Default coin To</label>
                    <div className="dropdown">
                      <button
                        className="btn btn-light dropdown-toggle w-100"
                        type="button"
                        onClick={() => toggleDropdown('cryptoTo')}
                      >
                        <img
                          src={cryptoOptions.find((opt) => opt.value === selectedCryptoTo).icon}
                          alt={`${selectedCryptoTo} icon`}
                          style={{ width: 20, marginRight: 8 }}
                        />
                        {cryptoOptions.find((opt) => opt.value === selectedCryptoTo).label}
                      </button>
                      <ul className={`dropdown-menu w-100 ${openDropdown === 'cryptoTo' ? 'show' : ''}`}>
                        {cryptoOptions.map((option) => (
                          <li key={option.value}>
                            <button
                              className="dropdown-item d-flex align-items-center"
                              onClick={() => {
                                setSelectedCryptoTo(option.value);
                                setOpenDropdown(null);  // Close the dropdown after selection
                              }}
                            >
                              <img
                                src={option.icon}
                                alt={`${option.label} icon`}
                                style={{ width: 20, marginRight: 8 }}
                              />
                              {option.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fiat' && (
          <div>
            <div className="configurator__row">
              <div className="config-item mt-3">
                <label htmlFor="fiat-amount" className="form-label">
                  Default amount fiat
                </label>
                <input
                  id="fiat-amount"
                  className="form-control"
                  type="text"
                  inputMode="decimal"
                  defaultValue="0.01"
                />
              </div>
              <div className="row">
                <div className="col-6">
                  <div className="custom-selector">
                    <label className="custom-selector__label">Default coin from Fiat</label>
                    <div className="dropdown">
                      <button
                        className="btn btn-light dropdown-toggle w-100"
                        type="button"
                        onClick={() => toggleDropdown('fiatFrom')}
                      >
                        <img
                          src={fiatOptions.find((opt) => opt.value === selectedFiatFrom).icon}
                          alt={`${selectedFiatFrom} icon`}
                          style={{ width: 20, marginRight: 8 }}
                        />
                        {fiatOptions.find((opt) => opt.value === selectedFiatFrom).label}
                      </button>
                      <ul className={`dropdown-menu w-100 ${openDropdown === 'fiatFrom' ? 'show' : ''}`}>
                        {fiatOptions.map((option) => (
                          <li key={option.value}>
                            <button
                              className="dropdown-item d-flex align-items-center"
                              onClick={() => {
                                setSelectedFiatFrom(option.value);
                                setOpenDropdown(null);  // Close the dropdown after selection
                              }}
                            >
                              <img
                                src={option.icon}
                                alt={`${option.label} icon`}
                                style={{ width: 20, marginRight: 8 }}
                              />
                              {option.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="custom-selector">
                    <label className="custom-selector__label">Default coin To Fiat</label>
                    <div className="dropdown">
                      <button
                        className="btn btn-light dropdown-toggle w-100"
                        type="button"
                        onClick={() => toggleDropdown('fiatTo')}
                      >
                        <img
                          src={fiatOptions.find((opt) => opt.value === selectedFiatTo).icon}
                          alt={`${selectedFiatTo} icon`}
                          style={{ width: 20, marginRight: 8 }}
                        />
                        {fiatOptions.find((opt) => opt.value === selectedFiatTo).label}
                      </button>
                      <ul className={`dropdown-menu w-100 ${openDropdown === 'fiatTo' ? 'show' : ''}`}>
                        {fiatOptions.map((option) => (
                          <li key={option.value}>
                            <button
                              className="dropdown-item d-flex align-items-center"
                              onClick={() => {
                                setSelectedFiatTo(option.value);
                                setOpenDropdown(null);  // Close the dropdown after selection
                              }}
                            >
                              <img
                                src={option.icon}
                                alt={`${option.label} icon`}
                                style={{ width: 20, marginRight: 8 }}
                              />
                              {option.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RefralExhange;
