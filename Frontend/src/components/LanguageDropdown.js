// LanguageDropdown.js

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import 'bootstrap/dist/css/bootstrap.min.css';

const LanguageDropdown = () => {
  const [countries, setCountries] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const languageCodes = [
    { code: 'US', name: '' },
    { code: 'ES', name: '' },
    { code: 'FR', name: '' },
    { code: 'CN', name: '' },
  ];

  useEffect(() => {
    const fetchFlags = async () => {
      try {
        const responses = await Promise.all(
          languageCodes.map(lang => 
            fetch(`https://restcountries.com/v3.1/alpha/${lang.code}`)
          )
        );
        const countriesData = await Promise.all(responses.map(res => res.json()));
        setCountries(countriesData);
        setSelectedLanguage(countriesData[0]); // Default to the first language
      } catch (error) {
        console.error("Error fetching country data:", error);
      }
    };

    fetchFlags();
  }, []);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const handleChange = (country) => {
    setSelectedLanguage(country);
    setDropdownOpen(false);
  };

  return (
    <div className="dropdown">
      <Link 
        className="nav-link dropdown-toggle" 
        to="#" 
        onClick={toggleDropdown} 
        aria-haspopup="true" 
        aria-expanded={dropdownOpen}
      >
        {selectedLanguage && selectedLanguage[0] && (
          <>
            <img 
              src={selectedLanguage[0].flags.png} 
              alt={`${selectedLanguage[0].name?.common} flag`} 
              style={{ width: '20px', marginRight: '5px' }} 
            />
            {selectedLanguage[0].translations?.eng?.common || ''}
          </>
        )}
      </Link>
      {dropdownOpen && (
        <div className="dropdown-menu show">
          {countries.map(country => (
            <button 
              key={country[0].cca2} 
              className="dropdown-item" 
              onClick={() => handleChange(country)}
            >
              {country[0].flags?.png && (
                <img 
                  src={country[0].flags.png} 
                  alt={`${country[0].name?.common} flag`} 
                  style={{ width: '20px', marginRight: '5px' }} 
                />
              )}
              {country[0].translations?.eng?.common || country[0].name?.common}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
