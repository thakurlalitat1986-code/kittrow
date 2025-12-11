import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css';  
import './Allcommon.css';  
import Languageoption from '../components/language-dropdown'; 
import { useTranslation } from 'react-i18next';
import i18next from "i18next";
// nav icon images
import bitcoinIcon from '../assets/images/nav-icon/bitcoin.svg';
import ethereumIcon from '../assets/images/nav-icon/ethereum.svg';
import referralIcon from '../assets/images/nav-icon/referral-program-icon.svg';
import affiliateIcon from '../assets/images/nav-icon/affiliate-program-icon.svg';
import howworksIcon from '../assets/images/nav-icon/how-it-works.svg';
import statusIcon from '../assets/images/nav-icon/status-page.svg';
import faqIcon from '../assets/images/nav-icon/faq.svg';
import contactIcon from '../assets/images/nav-icon/contact-support.svg';



const Navbar = ({ auth, onLoginClick, onSignupClick }) => {
  const { t } = useTranslation(); // i18next hook to get translations
    // Preload images using useEffect
    useEffect(() => {
      const images = [
        bitcoinIcon,
        ethereumIcon,
        referralIcon,
        affiliateIcon,
        howworksIcon,
        statusIcon,
        faqIcon,
        contactIcon
      ];
      
      // Preload all images
      images.forEach(image => {
        const img = new Image();
        img.src = image;
      });
    }, []); // Empty dependency array ensures this runs once on component mount
  
  // State to control visibility of dropdowns
  const [isBuyDropdownOpen, setIsBuyDropdownOpen] = useState(false);
  const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
  const [isSupportDropdownOpen, setIsSupportDropdownOpen] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false); // New state for controlling the navbar toggle

  // Handle language change
  const handleLanguageChange = (languageCode) => {
    console.log('Language changed to:', languageCode);
    i18next.changeLanguage(languageCode); // Change language using i18next
  };

  // Handle closing dropdown after item selection
  const closeDropdown = () => {
    setIsBuyDropdownOpen(false);
    setIsBusinessDropdownOpen(false);
    setIsSupportDropdownOpen(false);
  };

  // Toggle navbar visibility
  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen); // Toggle navbar open/close
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/"><img src="/kittrow/images/logo.png" alt="Logo" /></Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            aria-controls="navbarText" 
            aria-expanded={isNavbarOpen ? "true" : "false"} 
            aria-label="Toggle navigation"
            onClick={toggleNavbar} // Handle the toggle manually
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse ${isNavbarOpen ? 'show' : ''}`} id="navbarText">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* Buy/Sell Dropdown */}
              <li className="nav-item dropdown">
                <Link 
                  className="nav-link dropdown-toggle" 
                  to="#" 
                  id="buy" 
                  role="button" 
                  aria-expanded={isBuyDropdownOpen}
                  onClick={() => setIsBuyDropdownOpen(!isBuyDropdownOpen)}
                >
                 {t('Buy')}
                </Link>
                {isBuyDropdownOpen && (
                  <ul className="dropdown-menu" aria-labelledby="buy">
                    <li><Link className="dropdown-item" to="/Buy" onClick={closeDropdown}><img src={bitcoinIcon} alt="nav-icon" />  Buy</Link></li>
                    <li><Link className="dropdown-item" to="/Sell" onClick={closeDropdown}><img src={ethereumIcon} alt="nav-icon" />  Sell</Link></li>                 
                  </ul>
                )}
              </li>

              {/* Business Dropdown */}
              <li className="nav-item dropdown">
                <Link 
                  className="nav-link dropdown-toggle" 
                  to="#" 
                  id="business" 
                  role="button" 
                  aria-expanded={isBusinessDropdownOpen}
                  onClick={() => setIsBusinessDropdownOpen(!isBusinessDropdownOpen)}
                >
                 {t('bussiness')}
                </Link>
                {isBusinessDropdownOpen && (
                  <ul className="dropdown-menu" aria-labelledby="business">
                    <li><Link className="dropdown-item" to="/business" onClick={closeDropdown}><img src={referralIcon} alt="nav-icon" />  Referral</Link></li>
                    <li><Link className="dropdown-item" to="/affiliate" onClick={closeDropdown}><img src={affiliateIcon} alt="nav-icon" />  Affiliate</Link></li>                 
                  </ul>
                )}
              </li>

              {/* Support Dropdown */}
              <li className="nav-item suprt dropdown">
                <Link 
                  className="nav-link dropdown-toggle" 
                  to="#" 
                  id="suprt"
                  role="button" 
                  aria-expanded={isSupportDropdownOpen}
                  onClick={() => setIsSupportDropdownOpen(!isSupportDropdownOpen)}
                >
                  {t('support')} 
                </Link>
                {isSupportDropdownOpen && (
                  <ul className="dropdown-menu" aria-labelledby="supportDropdown">
                    <li><Link className="dropdown-item" to="/itworks" onClick={closeDropdown}><img src={howworksIcon} alt="nav-icon" />  How it works</Link></li>
                    <li><Link className="dropdown-item" to="/status" onClick={closeDropdown}><img src={statusIcon} alt="nav-icon" />  Status</Link></li>
                    <li><Link className="dropdown-item" to="/faq" onClick={closeDropdown}><img src={faqIcon} alt="nav-icon" />  FAQ</Link></li>
                    <li><Link className="dropdown-item" to="/support" onClick={closeDropdown}><img src={contactIcon} alt="nav-icon" />  Contact</Link></li>
                  </ul>
                )}
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/whyus">{t('whyus')}</Link>
              </li>
            </ul>

            <div className="navbar-text">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Languageoption onChange={handleLanguageChange} />
                </li>

                {auth ? (
                  <li className="nav-item">
                    <Link className="nav-link" to="/dashboard">{t('dashboard')}</Link>
                  </li>
                ) : (
                  <>
                    <li className="nav-item">
                      <button className="nav-link" onClick={onLoginClick}>{t('login')}</button>
                    </li>
                    <li className="nav-item">
                      <button className="nav-link sign-btn" onClick={onSignupClick}>{t('signup')}</button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
