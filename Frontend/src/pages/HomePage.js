import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
//import CryptoRateSwapper from './CryptoRateSwapper';
import './HomePage.css';
// import Demo from '../components/Demo';
import OrderExchange from '../components/OrderExchange';

import { useTranslation } from 'react-i18next';
import SignupModal from '../components/SignupModal'; // Import the SignupModal component


const HomePage = ({ onLogin }) => {
  const { t } = useTranslation(); // i18next hook to get translations
  const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility

  

  const openSignupModal = () => {
    setIsModalOpen(true); // Open modal
  };

  const closeSignupModal = () => {
    setIsModalOpen(false); // Close modal
  };

    

    return (
        <div className="bg-hm" style={{ background: "#160E23 url('../kittrow/images/bd-bg.png') no-repeat top right" }}>
            <div>
        {/*==============Header Close here!====================*/}  
        <section className="container">
          <div className="row justify-content-center">
            <div className="exchange col-lg-8">
              <h1 className="text-center b-txt">
              {t('coinStats')} <span> {t('cryptoConverter')} </span> {t('sounds')} <span> {t('valuableTool')} </span> {t('dealingWith')} <span> {t('cryptocurrencies')} </span>.
              </h1>
              <div className="ex-fommm">
              <OrderExchange /> 
              </div>

            </div>
           
          </div>
          
        </section>
       
      
        {/*===================Exchange Part!==================*/}
        <section className="container">
          <div className="unlock">
            <h4>Unlock exclusive benefits with Pro!</h4>
            <Link className="button sig-orange" onClick={openSignupModal}>Signup Now!</Link>
          </div>
        </section>
        {/*============Rapid sectio!=================*/}
        <section className="rapid-sec container sec-space">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="sec-title">Rapid cryptocurrency platform</h2>
              <p>The average time for exchange is about 5 minutes. You can track the crypto swap progress on the exchange page.</p>
              <div className="number-bx row">
                <div className="col-md-4">
                  <h4>
                    <span>98%</span>
                    Triumph Rate
                  </h4>
                </div>
                <div className="col-md-4">
                  <h4>
                    <span>1M</span>
                    Satisfied Clients
                  </h4>
                </div>
                <div className="col-md-4">
                  <h4>
                    <span>5min</span>
                    Exchange Time
                  </h4>
                </div>
              </div>
              <Link className="t-now" onClick={openSignupModal}>Try Now</Link>
            </div>
            <div className="col-md-6">
              <div className="img-bx"><img src="/kittrow/images/crypto.png" alt="" /></div>
            </div>
          </div>
        </section>
        {/*=====================Crypto Trading part!==================*/}
        <section className="container">
          <div className="cryp-t">
            <h2 className="sec-title">Your top-tier crypto trading platform</h2>
            <div className="row">
              <div className="col-md-4">
                <div className="bx-wrp">
                  <div className="img-bx"><img src="/kittrow/images/currency.png" alt="" /></div>
                  <h3>Choose Currency</h3>
                  <p>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.&nbsp;</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="bx-wrp">
                  <div className="img-bx"><img src="/kittrow/images/deposit.png" alt="" /></div>
                  <h3>Make Deposit</h3>
                  <p>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.&nbsp;</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="bx-wrp">
                  <div className="img-bx"><img src="/kittrow/images/coin.png" alt="" /></div>
                  <h3>Choose Currency</h3>
                  <p>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.&nbsp;</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*============Rapid sectio!=================*/}
        <section className="rapid-sec container sec-space">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="img-bx"><img src="/kittrow/images/buy-c.png" alt="" /></div>
            </div>
            <div className="col-md-6">
              <h2 className="sec-title">Get your Coins</h2>
              <p>You can buy any crypto with more than 50 fiat currencies using your Visa or MasterCard</p>
            </div>
          </div>
          <div className="buy-card"><img src="/kittrow/images/card-opt.png" alt="" /></div>
        </section>
        {/*============new section!=================*/}
        <section className="rapid-sec container sec-space">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="sec-title">Start your crypto journey</h2>
              <p>We makes it easy to get started. Sign up today to buy and sell 292 cryptocurrencies.&nbsp;</p>
              <Link className="t-now" onClick={openSignupModal}>Try Now</Link>
            </div>
            <div className="col-md-6">
              <div className="img-bx"><img src="/kittrow/images/bitcoin.png" alt="" /></div>
            </div>
          </div>
        </section>
      </div>
      {/* Add SignupModal and pass props */}
      <SignupModal
        isOpen={isModalOpen}
        onRequestClose={closeSignupModal}
        onLoginClick={closeSignupModal} // Close modal when login button is clicked
      />
        </div>
    );
};

export default HomePage;
