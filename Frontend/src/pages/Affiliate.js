import React, { useEffect, useState } from 'react';
import './Affiliate.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

function Affiliate() {

   const [activeIndex, setActiveIndex] = useState(null);
  
    const faqs = [
      {
        question: "What is a Kittrow cryptocurrency affiliate program?",
        answer:
          "When you share a unique affiliate link generated just for you on your blog, web page, or social media account, you become an affiliate. The affiliate earns a commission each time their referral makes a purchase through the unique affiliate link associated with their recommendation.",
      },
      {
        question: "How to become a crypto affiliate?",
        answer:
          "To become a Kittrow partner, you need to register and select a crypto referral program.Then our managers will contact you to conclude an agreement and ship promotional materials for all our products.The process typically takes a few minutes, depending on payment method.",
      },
      {
        question: "Do I need to pay for joining a partner program?",
        answer:
          "You don’t need to pay for joining our Crypto Affiliate Program. You are the one who’s gonna be paid!.",
      },
      {
        question: "What affiliate program should I choose?",
        answer: "Choosing the best crypto affiliate program depends on the type of your clients. If they are mainly businesses, then pay close attention to the first affiliate program that provides turnkey solutions. And the second affiliate program is more suitable for those, whose clients may need customized solutions.",
      },
      {
        question: "How to attract an affiliate?",
        answer: "The strategy for attracting referrals is different for each business. Choose an affiliate program that suits your audience, develop a strategy for attracting crypto referrals based on the characteristics of your business. For instance, educating your audience about crypto products is a great way to arouse interest among potential referrals.",
      },
      {
        question: "What kind of earnings can I expect?",
        answer: "You have unlimited earning potential, as there is no ceiling on your earnings. You can refer as many partners as you like to various instruments and receive interest on each transaction and deal they make.",
      },
      {
        question: "What are the benefits of these products?",
        answer: "The benefits of these products include profit generation from the first transaction your partner closes and infinite potential for profit growth by bringing an unlimited number of partners for any product. Additionally, you receive 24/7 technical support, with a specialist addressing tasks within 15 minutes. The products also offer the market's broadest affiliate crypto tools, featuring three complete solutions and ten individual tools to meet all your needs.",
      },
      {
        question: "Is there technical support available??",
        answer: "Yes, we offer integration support at every step, your affiliate will be able to contact us right away.",
      },
    ];
  
    const toggleAnswer = (index) => {
      setActiveIndex(activeIndex === index ? null : index);
    };

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    contact: "",
    message: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission delay
    setTimeout(() => {
      setLoading(false);
      setSuccessMessage(true);

      // Reset form fields
      setFormData({
        email: "",
        contact: "",
        message: "",
      });

      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage(false);
      }, 3000);
    }, 2000); // Simulating a 2-second server response
  };







  const navigate = useNavigate();

  const openContact = () => {
    navigate('/support');
  };
  const openRefrl = () => {
    navigate('/business');
  };
  return (
    <div className="page-wrapper" id="aff-p">
  {/* Affiliate Program Section */}
  <section className="section-bg" id="af-pr">
    <div className="container">
      {/* Heading */}
      <div className="row-flex">
        <div>
          <h1 className="display-4">Affiliate Program KITTROWSolutions</h1>
          <p className="lead">
            Introduce crypto projects to NOW Solutions and earn up to{" "}
            <span className="highlight">25%</span> with our crypto partner
            program!
          </p>
          <p>
            Let’s check how much you can get{" "}
            <span className="text-green">😎</span>
          </p>
        </div>
        <div>
          {/* Profit Box */}
          <div className="profit-box">
            <h2>
              Earn <span className="text-green">25%</span> from our commission
            </h2>
            <p className="lead">
              Monthly turnover: <strong>1000 BTC</strong> (~ $93,272,100.43)
            </p>
            <h3>
              Your profit: <span className="text-green">+ 1.50 BTC</span> (~
              $139,908.15)
            </h3>
            <div className="my-4">
              <img src="images/bitcoin1.png" alt="Chart Image" />
            </div>
            <button className="btn btn-green btn-lg" onClick={openRefrl}>Become a Partner</button>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* how it works */}
  <div className="container-fluid" id="hw-it">
    {/* <h1>Hello World!</h1>
    <p>Resize the browser window to see the effect.</p>
    <p>The columns will automatically stack on top of each other when the screen is less than 768px wide.</p> */}
    <div className="row">
      {/* Column 1 */}
      <div className="col-sm-4">
        <h1>How it works</h1>
      </div>
      {/* Column 2: Email Icon, Text, and Button */}
      <div className="col-sm-2 text-center">
        <div className="icon-circle">
          <i className="bi bi-envelope" /> {/* Email Icon */}
        </div>
        {/* <p>Join the program NOW</p> */}
        <button className="btn btn-custom">Join Program Now!</button>
      </div>
      {/* Column 3: Right Arrow */}
      <div className="col-sm-1 text-center">
        {/* Option 1: Font Awesome or Glyphicons */}
        <i className="bi bi-arrow-right" /> {/* Right Arrow Icon */}
        {/* Option 2: Image (Uncomment to use an image instead) */}
        {/* <img src="https://via.placeholder.com/30" alt="Right Arrow"> */}
      </div>
      {/* Column 4 */}
      <div className="col-sm-2 text-center">
        <div className="icon-circle">
          <i className="bi bi-chat-dots" />
        </div>
        <p>Contact us</p>
      </div>
      {/* Column 5 */}
      <div className="col-sm-1 text-center">
        <i className="bi bi-arrow-right" /> {/* Right Arrow Icon */}
      </div>
      {/* Column 6 */}
      <div className="col-sm-2 text-center">
        <div className="icon-circle">
          <i className="bi bi-currency-bitcoin" /> {/* Bitcoin Icon */}
        </div>
        <p>Earn money 😎</p>
      </div>
    </div>
  </div>
  <div className="container" id="profit">
    <div className="row pr-fit">
      {/* Column 1 */}
      <div className="col-sm-6">
        <h2>Passive Income - Active Profit!</h2>
        <p>
          Check an example of the results that our partners achieve. The more
          leads with high turnover you bring – the more you earn!
        </p>
        {/* Three Inner Columns */}
        <div className="row inner-columns">
          <div className="col-sm-4 text-center">
            <h4>$5853</h4>
            <p>Average Monthly Bill</p>
          </div>
          <div className="col-sm-4 text-center">
            <h4>$5853</h4>
            <p>Average Monthly Bill</p>
          </div>
          <div className="col-sm-4 text-center">
            <h4>$5853</h4>
            <p>Average Monthly Bill</p>
          </div>
        </div>
        {/* Contact Us Button */}
        <div className="content">
          <button className="btn btn-custom" onClick={openContact}>Contact Us</button>
        </div>
      </div>
      {/* Column 2 */}
      <div className="col-sm-6">
        <img
          src="images/New Project.png"
          alt="Placeholder Image"
          className="img-responsive"
        />
      </div>
    </div>
  </div>
  {/* how to earn kittrow */}
  <div className="container mt-5" id="ern-w">
    {/* Main Heading */}
    <h1 className="text-center mb-4">How to Earn with KittRow</h1>
    {/* Tabs Navigation */}
    <ul className="nav nav-tabs" id="myTab" role="tablist">
      <li className="nav-item" role="presentation">
        <button
          className="nav-link active"
          id="tab-one-tab"
          data-bs-toggle="tab"
          data-bs-target="#tab-one"
          type="button"
          role="tab"
          aria-controls="tab-one"
          aria-selected="true"
        >
          Earn from every transaction
        </button>
      </li>
      <li className="nav-item" role="presentation">
        <button
          className="nav-link"
          id="tab-two-tab"
          data-bs-toggle="tab"
          data-bs-target="#tab-two"
          type="button"
          role="tab"
          aria-controls="tab-two"
          aria-selected="false"
        >
          Earn from every deal
        </button>
      </li>
    </ul>
    {/* Tabs Content */}
    <div className="tab-content mt-4" id="myTabContent">
      {/* Tab One Content */}
      <div
        className="tab-pane fade show active"
        id="tab-one"
        role="tabpanel"
        aria-labelledby="tab-one-tab"
      >
        {/* Two Columns */}
        <div className="row mb-5">
          {/* First Column */}
          <div className="col-md-6">
            <h6>Clients</h6>
            <p>
              Businesses are interested in crypto payments, swaps, exchange, and
              custodial solutions.
            </p>
            <h6>Products to Offer Them</h6>
            <ul>
              <li>KittRow Payments</li>
              <li>KITTrow</li>
              <li>KITTROW Custody</li>
            </ul>
            <h6>Your Profit</h6>
            <p>Earn 25% from our commission for a year 🎉.</p>
            <button className="btn btn-primary mt-3" onClick={openRefrl}>Start Earning Now</button>
          </div>
          {/* Second Column */}
          <div className="col-md-6">
            <img
              src="images/deal.png"
              className="img-fluid"
              alt="Placeholder Image"
            />
          </div>
        </div>
        {/* Below Columns: Single Column */}
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="text-center">Available Products</h2>
          </div>
        </div>
        {/* Three Columns */}
        <div className="row ktty">
          <div className="col-md-4">
            <div className="border p-3 h-100">
              <h4>KITTROW Payments</h4>
              <p>
                Help businesses accept crypto payments and donations in 300+
                currencies, including fiat payments and settlements.
              </p>
              <button className="btn btn-secondary position-absolute end-0 bottom-0 m-3">
                &gt;
              </button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="border p-3 h-100">
              <h4>Kittrow</h4>
              <p>
                Provide projects with an opportunity to integrate cross-chain
                swaps with 900+ cryptocurrencies via crypto API, widget, and
                other tools. Best rates and low fees.
              </p>
              <button className="btn btn-secondary position-absolute end-0 bottom-0 m-3">
                &gt;
              </button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="border p-3 h-100">
              <h4>Kittrow Custody</h4>
              <p>
                Grant platforms limitless access to blockchain operations:
                receive, store, convert, and manage crypto with a single robust
                API.
              </p>
              <button className="btn btn-secondary position-absolute end-0 bottom-0 m-3">
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Tab Two Content */}
      <div
        className="tab-pane fade"
        id="tab-two"
        role="tabpanel"
        aria-labelledby="tab-two-tab"
      >
        {/* Duplicate the same structure as Tab One */}
        <div className="row mb-5">
          {/* First Column */}
          <div className="col-md-6">
            <h6>Clients</h6>
            <p>
              Businesses are interested in crypto payments, swaps, exchange, and
              custodial solutions.
            </p>
            <h6>Products to Offer Them</h6>
            <ul>
              <li>KittRow Payments</li>
              <li>KITTrow</li>
              <li>KITTROW Custody</li>
            </ul>
            <h6>Your Profit</h6>
            <p>Earn 25% from our commission for a year 🎉.</p>
            <button className="btn btn-primary mt-3">Start Earning Now</button>
          </div>
          {/* Second Column */}
          <div className="col-md-6">
            <img
              src="images/cryptocurrency.png"
              className="img-fluid"
              alt="Placeholder Image"
            />
          </div>
        </div>
        {/* Below Columns: Single Column */}
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="text-center">Available Products</h2>
          </div>
        </div>
        {/* Three Columns */}
        <div className="row">
          <div className="col-md-4">
            <div className="border p-3 h-100">
              <h4>KITTROW Payments</h4>
              <p>
                Help businesses accept crypto payments and donations in 300+
                currencies, including fiat payments and settlements.
              </p>
              <button className="btn btn-secondary position-absolute end-0 bottom-0 m-3">
                &gt;
              </button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="border p-3 h-100">
              <h4>Kittrow</h4>
              <p>
                Provide projects with an opportunity to integrate cross-chain
                swaps with 900+ cryptocurrencies via crypto API, widget, and
                other tools. Best rates and low fees.
              </p>
              <button className="btn btn-secondary position-absolute end-0 bottom-0 m-3">
                &gt;
              </button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="border p-3 h-100">
              <h4>Kittrow Custody</h4>
              <p>
                Grant platforms limitless access to blockchain operations:
                receive, store, convert, and manage crypto with a single robust
                API.
              </p>
              <button className="btn btn-secondary position-absolute end-0 bottom-0 m-3">
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* BENEFITS */}
  <div className="container mt-5" id="benefit">
    <h4>Benefits</h4>
    {/* 2 Columns and 2 Rows */}
    <div className="row g-4">
      {/* Column 1 (Row 1) */}
      <div className="col-md-6">
        <div className="card h-100">
          <img
            src="images/profits.png"
            className="card-img-top"
            alt="Placeholder Image"
          />
          <div className="card-body">
            <h5 className="card-title">Profit after the first transaction</h5>
            <p className="card-text">
              As soon as your partner closes the first deal or transaction, you
              will make a profit
            </p>
          </div>
        </div>
      </div>
      {/* Column 2 (Row 1) */}
      <div className="col-md-6">
        <div className="card h-100">
          <img
            src="images/infinite.png"
            className="card-img-top"
            alt="Placeholder Image"
          />
          <div className="card-body">
            <h5 className="card-title">Infinite potential for profit growth</h5>
            <p className="card-text">
              You can bring an unlimited number of partners for any product
            </p>
          </div>
        </div>
      </div>
      {/* Column 1 (Row 2) */}
      <div className="col-md-6">
        <div className="card h-100">
          <img
            src="images/support-icon.png"
            className="card-img-top"
            alt="Placeholder Image"
          />
          <div className="card-body">
            <h5 className="card-title">24/7 Support</h5>
            <p className="card-text">
              Technical support is available around the clock. A specialist
              takes on the task within 15 minutes
            </p>
          </div>
        </div>
      </div>
      {/* Column 2 (Row 2) */}
      <div className="col-md-6">
        <div className="card h-100">
          <img
            src="images/market.png"
            className="card-img-top"
            alt="Placeholder Image"
          />
          <div className="card-body">
            <h5 className="card-title">
              Market's broadest affiliate crypto tools
            </h5>
            <p className="card-text">
              3 complete solutions and 10 individual tools for all your needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* contact information  */}
  <div className="container mt-5" id="assis">
    {/* Contact Form Heading and Description */}
    <div className="text-center mb-4">
      <h2>Contact Us</h2>
      <p>
        We’re here to help! Fill out the form below or book a call to connect
        with us.
      </p>
    </div>
    {/* Contact Form */}
    <div className="row justify-content-center">
      <div className="col-md-8">
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Your Email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          {/* Contact Number Field (Optional) */}
          <div className="mb-3">
            <label htmlFor="contact" className="form-label">
              Contact Number <span className="text-muted">(Optional)</span>
            </label>
            <input
              type="tel"
              className="form-control"
              id="contact"
              placeholder="Enter your contact number"
              value={formData.contact}
              onChange={handleChange}
            />
          </div>
          {/* Message Field */}
          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              Your Message
            </label>
            <textarea
              className="form-control"
              id="message"
              rows={5}
              placeholder="Write your message here"
              required
              value={formData.message}
              onChange={handleChange}
            />
          </div>
          {/* Buttons */}
          <div className="d-flex justify-content-between align-items-center">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <span>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Sending...
                </span>
              ) : (
                "Send"
              )}
            </button>
            {/* <button type="button" className="btn btn-secondary">
              Book a Call
            </button> */}
          </div>
          {/* Success Message */}
          {successMessage && (
            <div className="alert alert-success mt-3" role="alert">
              Message sent successfully!
            </div>
          )}
        </form>
      </div>
    </div>
  </div>
   {/*=====================FaQ part!==================*/}
   <section className="container py-5">
        <div className="">
          <h2 className="sec-title text-center">
           FAQ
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
</div>

  );
}

export default Affiliate;
