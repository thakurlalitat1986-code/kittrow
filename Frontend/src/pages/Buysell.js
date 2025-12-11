import React, { useState } from "react";
import "./Buysell.css";
import "bootstrap/dist/css/bootstrap.min.css";
//import Demo from '../components/Demo';
//import OrderExchange from '../components/OrderExchange';
import BuyOrderExchange from "../components/BuyOrderExchange";

const Buysell = () => {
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
              <span>Buy Bitcoin</span> (BTC) with Credit{" "}
              <span>
                <br /> Card{" "}
              </span>{" "}
              or<span> Debit </span> Card <br />
              Instantly
            </h1>
            <div className="ex-fom">
              <BuyOrderExchange />
            </div>
          </div>
        </div>
      </section>
      {/*===================Exchange Part!==================*/}
      <section className="container">
        <div className="unlock">
          <h4>Unlock exclusive benefits with Pro!</h4>
          <a className="button sig-orange" href="#">
            Signup Now!
          </a>
        </div>
      </section>
      {/*============new section!=================*/}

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
          <div className="row ">
            <div className="col-md-6 two-buy-sec ot ">
              <div className="bx-wrp">
                <h3>We will process your transaction even if you</h3>
                <p>
                  <ul>
                    <li>
                      Send a deposit in the wrong network, if this asset is
                      supported by our service
                    </li>
                    <li>Create a transaction with the wrong coin</li>
                    <li>Select an amount and then send a different one</li>
                    <li>Send more than one deposit for the same transaction</li>
                    <li>
                      Send a deposit long after the exchange was created or
                      completed
                    </li>
                  </ul>
                  &nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-6 two-buy-sec tf">
              <div className="bx-wrp">
                <h3>
                  We will not be able to proceed with the transaction on the
                  initial terms if you
                </h3>
                <p>
                  <ul>
                    <li>
                      Send a deposit for a fixed-rate exchange after the rate
                      expires, provided the rate declines over this timeframe
                    </li>
                    <li>Make a transaction using the wrong contract address</li>
                  </ul>
                  &nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-6 two-buy-sec ot border-sec">
              <div className="bx-wrp">
                <h3> You are free to request a refund</h3>
                <p>
                  <ul>
                    <li>
                      In these cases, we encourage you to contact our support
                      team
                    </li>
                    <li>
                      The exchange can be continued from there, or alternatively
                    </li>
                    <li>you are free to request a refund</li>
                  </ul>
                  &nbsp;
                </p>
              </div>
            </div>
            <div className="col-md-6 two-buy-sec tf border-sec four">
              <div className="bx-wrp">
                <h3>How to Cancel an Exchange</h3>
                <p>
                  <ul>
                    <li>
                      {" "}
                      If you didn’t send any funds yet, there is no need to
                      cancel the transaction; you can simply create a new one.
                    </li>
                    <li>
                      If you have already sent the funds for the exchange,
                      immediately contact our support team for assistance.
                    </li>
                  </ul>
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
        </div>
      </section>
    </>
  );
};

export default Buysell;
