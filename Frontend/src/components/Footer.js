import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; 

const Footer = ({ onLoginClick, onSignupClick }) => {
  useEffect(() => {
    // Create the JivoSite widget script element
    const script = document.createElement('script');
    script.src = "//code.jivosite.com/widget/a1lfIl2l9Q";
    script.async = true;

    // Append the script to the body
    document.body.appendChild(script);

    // Cleanup the script when the component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, []); //
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <h3>Take your crypto trading to the next level.</h3>
            <Link className="btn create-acc" onClick={onSignupClick}>Create Account</Link>
            <Link className="btn sig-nn" onClick={onLoginClick}>Sign in</Link>
          </div>
          <div className="col-md-2">
            <h3 className="flt"> Coin Pairs</h3>
            <ul className="f-menu">
              <li><Link className="dropdown-item" to="pair/BTC/1/USD/crypto" target="_blank">BTC  to USD</Link></li>
              <li><Link className="dropdown-item" to="pair/USDC/1/USD/crypto" target="_blank">USDC to USD</Link></li>
              <li><Link className="dropdown-item" to="pair/ETH/1/USD/crypto" target="_blank">ETH  to USD</Link></li>
              <li><Link className="dropdown-item" to="pair/USDT/1/USD/crypto" target="_blank">USDT to USD</Link></li>
             
              {/* <li><Link className="dropdown-item" to="pair/BTC/1500/USD/fiat" target="_blank">USD to BTC</Link></li>
              <li><Link className="dropdown-item" to="pair/USDT/1500/USD/fiat" target="_blank">USD to USDT</Link></li>
              <li><Link className="dropdown-item" to="pair/ETH/1500/USD/fiat" target="_blank">USD to ETH</Link></li>
              <li><Link className="dropdown-item" to="pair/USDC/1500/USD/fiat" target="_blank">USD to USDC</Link></li> */}
            </ul>
          </div>
          <div className="col-md-2">
            <h3 className="flt">Coin Pairs</h3>
            <ul className="f-menu">
              <li><Link className="dropdown-item" to="pair/BTC/1/EUR/crypto" target="_blank">BTC  to EURO</Link></li>
              <li><Link className="dropdown-item" to="pair/USDC/1/EUR/crypto" target="_blank">USDC to EURO</Link></li>
              <li><Link className="dropdown-item" to="pair/ETH/1/EUR/crypto" target="_blank">ETH  to EURO</Link></li>
              <li><Link className="dropdown-item" to="pair/USDT/1/EUR/crypto" target="_blank">USDT to EURO</Link></li>
              
              {/* <li><Link className="dropdown-item" to="pair/EURO/1500/BTC/fiat" target="_blank">EURO to BTC</Link></li>
              <li><Link className="dropdown-item" to="pair/USDT/1500/EUR/fiat" target="_blank">EURO to USDT</Link></li>
              <li><Link className="dropdown-item" to="#" target="_blank">EURO to ETH</Link></li>
              <li><Link className="dropdown-item" to="#" target="_blank">EURO to USDC</Link></li> */}


            </ul>
          </div>
          <div className="col-md-2">
            <h3 className="flt">Contact Us</h3>
            <ul className="f-menu">
              <li className="dropdown-item">Kittrow Finance ApS</li>
              <li className="dropdown-item">VASP License Denmark:</li>
              <li className="dropdown-item">44799529</li>
              <li className="dropdown-item">MSB Registration Number USA:</li>

              <li className="dropdown-item">31000262509509</li>
              <li className="dropdown-item">
                 <a  href="tel:+4593707804">+4593707804</a>
                </li>
              <li className="dropdown-item">
                 <a  href="mailto:trading@kittrow.com">trading@kittrow.com</a>
                </li>
            </ul>
          </div>
          <div className="col-md-3">
          <h3 >Community</h3>
            <ul className="social-ico">
              <li><Link to="#"><img src="/kittrow/images/fb.png" alt="Facebook" /></Link></li>
              <li><Link to="#"><img src="/kittrow/images/in.png" alt="LinkedIn" /></Link></li>
              <li><Link to="#"><img src="/kittrow/images/insta.png" alt="Instagram" /></Link></li>
            </ul>
            <ul className="social-ico">
              <li><Link to="#"><img src="/kittrow/images/youtube.png" alt="YouTube" /></Link></li>
              <li><Link to="#"><img src="/kittrow/images/twitter.png" alt="Twitter" /></Link></li>
              <li><Link to="https://t.me/kittrow"><img src="/kittrow/images/telegram.png" alt="Telegram" /></Link></li>
            </ul>
          </div>
        </div>
        <div className="copy-bar">

          <span>2025 All rights reserved.</span>
          <ul>
            <li><Link to="/privacy">Privacy Notice</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/cookie">Cookie Settings</Link></li>
            <li><Link to="/MICA-Regulations">MICA Regulations </Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
