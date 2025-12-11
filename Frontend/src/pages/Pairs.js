import React, { useState } from "react";
import { Link } from 'react-router-dom';

import "./Buysell.css";
import "bootstrap/dist/css/bootstrap.min.css";
//import Demo from '../components/Demo';
import OrderTwo from "../components/OrderTwo";
import SignupModal from '../components/SignupModal'; // Import the SignupModal component

const Pairs = () => {
    const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility
  
  const openSignupModal = () => {
    setIsModalOpen(true); // Open modal
  };

  const closeSignupModal = () => {
    setIsModalOpen(false); // Close modal
  };
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How Do I Buy BTC Instantly With a Credit Card?",
      answer:
        "You can track your order using the tracking link provided in your confirmation email.",
    },
    {
      question: "How Long Does It Take to Buy Bitcoin?",
      answer:
        "The process typically takes a few minutes, depending on payment method.",
    },
    {
      question: "Is It Safe to Buy BTC on Kittrow?",
      answer:
        "Yes, Kittrow employs strong security measures to protect your data.",
    },
    {
      question: "Can I Buy Bitcoin with a Prepaid Card?",
      answer: "Yes, many prepaid cards can be used for buying Bitcoin.",
    },
    {
      question: "Can I Purchase Bitcoin with a Bank Transfer?",
      answer: "Yes, bank transfers are a common method for purchasing Bitcoin.",
    },
  ];

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <section className="container">
        <div className="row justify-content-center">
          <div className="exchange col-lg-8">
            <h1 className="text-center b-txt">
              <span>Buy Sell</span> (Coin) with Credit{" "}
              <span>
                <br /> Card{" "}
              </span>{" "}
              or<span> Debit </span> Card <br />
              Instantly
            </h1>
            <div className="ex-fom">
              <OrderTwo />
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
     
      {/*============new section!=================*/}
      <section className="rapid-sec container sec-space py-5">
        <div className="row align-items-center">
          {/* <div className="col-md-6">
            <h2 className="sec-title">Price of Bitcoin in USD</h2>
            <p>
              Bitcoin currently trades at roughly $61004.28 and has changed by
              -3% over the past seven days. There are currently about 19,762,118
              Bitcoin tokens in circulation.
              <br /> <br />
              As a decentralized currency, you can trade Bitcoin freely without
              relying on traditional finance systems.
            </p>
          </div> */}
          <div className="col-md-6">
            <div className="img-bx">
              <img
                src="images/pngtree-bitcoin-token-exploding-crypto-currency-and-halving-btc-png-image_13067770 1.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      {/*=====================Crypto Trading part!==================*/}
      <section className="container">
        <div className="cryp-t">
          <h2 className="sec-title">
            How to Buy BTC with a Credit or Debit Card
          </h2>
          <p className="pe-5">
            Kittrow is a great place to buy Bitcoin. You can use your credit or
            debit card, and you don't have to sign up first. It works with Visa
            and Mastercard cards.
          </p>
          <div className="row pd-sec">
            <div className="col-md-4 one-buy">
              <div className="bx-wrp">
                <h3>Сhoose Buy/Sell Crypto</h3>
                <p>
                  Choose the fiat currency and enter the amount you wish to
                  send.&nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-4 bdr-sec one-buy">
              <div className="bx-wrp">
                <h3>Enter Your Details</h3>
                <p>
                  Select Bitcoin and enter your credit or debit card
                  details.&nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-4 one-buy">
              <div className="bx-wrp">
                <h3>Complete the Purchase</h3>
                <p>
                  Preview your transaction details and confirm the
                  purchase.&nbsp;
                </p>
              </div>
            </div>
            {/* <div className="col-md-12 btn-buy">
              <button>Buy BTC</button>
            </div> */}
          </div>
        </div>
      </section>
      {/*=====================Crypto Trading twopart!==================*/}
      <section className="container py-5">
        <div className="cryp-two">
          <h2 className="sec-title">
            How to Buy BTC with a Credit or Debit Card
          </h2>
          <p className="pe-5">
            Kittrow is a great place to buy Bitcoin. You can use your credit or
            debit card, and you don't have to sign up first. It works with Visa
            and Mastercard cards.
          </p>
          <div className="row pd-sec">
            <div className="col-md-6 two-buy-sec ot ">
              <div className="bx-wrp">
                <h3>Lending</h3>
                <p>
                  You can earn interest by lending your tokens on a lending
                  platform. There are different types of platforms with varying
                  interest rates and terms. Choose the one that best suits your
                  needs.&nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-6 two-buy-sec tf">
              <div className="bx-wrp">
                <h3>Swap</h3>
                <p>
                  Exchange your Bitcoin for different cryptocurrencies to create
                  a more balanced portfolio.&nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-6 two-buy-sec ot border-sec">
              <div className="bx-wrp">
                <h3>Hold</h3>
                <p>
                  Bitcoin could be a valuable asset. Its price could go up in
                  the future, especially since it's still much lower than its
                  highest point.&nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-6 two-buy-sec tf border-sec four">
              <div className="bx-wrp">
                <h3>Payment</h3>
                <p>
                  Bitcoin is becoming a popular payment method. You can use it
                  to pay for various goods and services, including travel,
                  fashion, technology, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*=====================FaQ part!==================*/}
      <section className="container py-5">
        <div className="cryp-t">
          <h2 className="sec-title">
            Answers to Your Bitcoin Buying Questions
          </h2>
          <div className="row">
            <div className="faq-container">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={index}>
                  <div
                    className="faq-question"
                    onClick={() => toggleAnswer(index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon">
                      {activeIndex === index ? "-" : "+"}
                    </span>
                  </div>
                  {activeIndex === index && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          {/* Add SignupModal and pass props */}
      <SignupModal
        isOpen={isModalOpen}
        onRequestClose={closeSignupModal}
        onLoginClick={closeSignupModal} // Close modal when login button is clicked
      />
        </div>
      </section>
    </>
  );
};

export default Pairs;
