import React, { useRef ,useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Business.css';
import RefralEnqueryform from '../components/RefralEnqueryform';
import RefralExhange from '../components/RefralExhange';
import BootstrapModal from '../components/BootstrapModal';


function Business() {

  const inputRef = useRef(null); // Reference for the input field

  const handleCopy = () => {
    if (inputRef.current) {
      // Get the current value of the input field
      const textToCopy = inputRef.current.value || inputRef.current.defaultValue;

      navigator.clipboard
        .writeText(textToCopy)
    }
  };


  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);
  const [monthlyExchanges, setMonthlyExchanges] = useState(0);
  const [profit, setProfit] = useState(0); // Set default profit as number, not string

  // Handle input change
  const handleInputChange = (event) => {
    const value = parseFloat(event.target.value) || null; // Ensure input is a number

    setMonthlyExchanges(value);

    // Calculate profit (example: profit = exchanges * rate)
    const calculatedProfit = value * 0.004; // Example rate of 0.004 BTC per exchange
    setProfit(calculatedProfit); // Store the number directly
  };
  
  return (
    <div id="rfrl-main">
           <div className="container py-5" id="ref-p">
  <div className="row justify-content-center">
    {/* Sidebar */}
    {/* Main Content */}
    <div className="col-md-10 main-content">

      <h2 className="market">Benefit from Making Remarkable Content</h2>
      <p className="ben">
        Share unique affiliate links generated just for you on your blog, web
        page, or social media account and get paid for every exchange made
        through your links. Get your own set of affiliate links after a short
        registration process!
      </p>
      <div className="card mb-3">
          <div className="card-body bnfcal">
            <h5 className="card-title bkl">Benefit Calculator</h5>
            <p className="card-text bkl">Let's check how much you can get</p>
            <div className="benefit-calculator">
      <div className="benefit-calculator-row">
        {/* Exchange Input */}
        <p className="benefit-title">Monthly Exchanges</p>
        <div className="benefit-input">

          <input
            type="number"
            id="monthly"
            name="monthly"
            placeholder="Exchanges"
            value={monthlyExchanges}
            onChange={handleInputChange}
            autoComplete="off"
            placeholder="Exchange"
            className="benefit-input-field"
          />
          <span className="benefit-label">BTC</span>
        </div>

        {/* Profit Display */}
        <div className="benefit-profit">
        <p className="benefit-profit-title">Your Profit</p>

          <span className="profit-value">{profit.toFixed(4)}</span>
          <span className="benefit-label">BTC</span>
          <img
            src="images/check.svg"
            alt="Check Icon"
            className="profit-iconrfl"
          />
        </div>
      </div>

      {/* Arrow Icon */}
      <div className="arrow-icon-container">
        <img
          src="images/arrow-grey.svg"
          alt="Arrow"
          className="arrow-icon"
        />
      </div>
    </div>
          </div>
          <BootstrapModal showModal={showModal} onClose={closeModal} />

        </div>
      {/* Additional Card */}
      <div className="card mb-3">
        <div className="card-body ">
          <div className="field-part ">
            <h5 className="card-title mb-2">Copy Link</h5>
            <div className="row">
              <div className="col-md-6 mb-2">
                <input
                 ref={inputRef} 
                  type="text"
                  className="form-control form-control-lg "
                  defaultValue="https://cryptoexchange.com/referral/12345"
                  readOnly=""
                />
              </div>
              <div className="col-md-4 mb-2" id="cpy">
                <button
                  type="button"
                  className="btn btn-lg btn-outline-primary" id="cpybtn" onClick={handleCopy}
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
          <div className="social-links">
            {/* <a href="https://twitter.com" target="_blank">Twitter</a> */}
            <a
              href="https://www.facebook.com"
              target="_blank"
              className="text-primary me-3"
            >
              <i className="bi bi-facebook" style={{ fontSize: "2rem" }} />
            </a>
            <a
              href="https://www.twitter.com"
              target="_blank"
              className="text-info"
            >
              <i className="bi bi-twitter" style={{ fontSize: "2rem" }} />
            </a>
            {/* <a href="https://facebook.com" target="_blank"></a> */}
          </div>
        </div>
      </div>
      {/* customise button 2 section */}
      <section className="py-5 bg-light" id="butt">
        <div className="container">
          {/* Heading and Description */}
          <div className=" mb-4">
            <h2 className="mb-3">Button</h2>
            <p className="lead">
              For custom websites, we offer a neat button. Use the configurator
              below to get the code necessary for deploying the selected tool to
              your platform.
            </p>
            <button type="button" className="btn btn-secondary btn-lg">
              EXCHANGE
            </button>
          </div>
          {/* Two Columns Section */}
          <div className="flex-container">
            {/* First Column */}
              {/* Tabs Content */}
              <RefralExhange/>

             
            {/* Second Column */}
            <div className="col-md-6">
              {/* Column Heading */}
              <h4 className="text-center">
                Place a source code to your web page
              </h4>
              <div className="d-flex align-items-center justify-content-center">
                <button
                  className="btn btn-success"
                  onClick={openModal}
                >
                  Get Your Code
                </button>
              </div>
            </div>
          </div>
        </div>

      </section>
     
      {/* Success Story Section */}
      <h4 className="sust">Success Story: How Our Platform Changed Lives</h4>
      <div className="row success-story">
        {/* Image on the left */}
        <div className="col-md-5">
          <img src="images/happy.png" alt="Success Story Image" />
        </div>
        {/* Text on the right */}
        <div className="col-md-7">
          <p>
            Are you a blogger or crypto enthusiast? We are looking for your
            success stories. We believe that you know everything about the world
            of crypto and can share your knowledge with your audience. More
            importantly, you’ve tried many different instant exchange services
            and truly think that ChangeNOW is the most fast-paced, secure and
            user-friendly service.
            <br />
            <br />
            If you are out there and already have a post about ChangeNOW or a
            story how ChangeNOW helped you in real life, please, send it to us
            at support@changenow.io. And maybe next time when you check out our
            website, you will see your story there. We will also thank you with
            NOW tokens.
          </p>
        </div>
      </div>
      {/* get video content */}
      <div className="container video-section">
        {/* Section Title */}
        <h2 className="video-title text-center">
          Creativity Helps Content Go Viral
        </h2>
        <p className="video-description text-center">
          Make creative content to gain more love from your audience
        </p>
        {/* Video Row */}
        
      </div>
      {/* Diversity */}
      <div className="header-section diversity">
        <div className="container content-wrapper">
          {/* Left Text Section */}
          <div className="text-content">
            <h1>Appreciate Diversity</h1>
            <p>We strongly encourage content creation in your local language</p>
          </div>
          {/* Right Image Section */}
          <div>
            <img src="images/flags-new.png" alt="Flags" className="flags-image" />
          </div>
        </div>
      </div>
      {/* how to get paid */}
      <div className="container my-5" id="my-5">
        <div className="how-to-get-paid">
          <h2 className="text-center">How to Get Paid</h2>
          <div className="step-container">
            {/* Step 1 */}
            <div className="step">
              <div className="icon">
                <i className="bi bi-plus-circle" />
              </div>
              <p className="step-text">Register</p>
            </div>
            <div className="arrow">
              <i className="bi bi-arrow-right-circle" />
            </div>
            {/* Step 2 */}
            <div className="step">
              <div className="icon">
                <i className="bi bi-link-45deg" />
              </div>
              <p className="step-text">Create link</p>
            </div>
            <div className="arrow">
              <i className="bi bi-arrow-right-circle" />
            </div>
            {/* Step 3 */}
            <div className="step">
              <div className="icon">
                <i className="bi bi-person-circle" />
              </div>
              <p className="step-text">Share it with your audience</p>
            </div>
            <div className="arrow">
              <i className="bi bi-arrow-right-circle" />
            </div>
            {/* Step 4 */}
            <div className="step">
              <div className="icon">
                <i className="bi bi-percent" />
              </div>
              <p className="step-text">Get monthly payouts in Bitcoins</p>
            </div>
          </div>
          <button className="btn">Start here</button>
        </div>
      </div>
      {/* contact form */}
      
      <RefralEnqueryform/>
    </div>
  </div>
</div>
  
  


    </div>
  );
}

export default Business;
