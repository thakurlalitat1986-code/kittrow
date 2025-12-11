import React from 'react';
import './About.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';



const Whyus = () => {
  const navigate = useNavigate();

  const openContact = () => {
    navigate('/support');
  };
    return (
      <>
      <section className="container">
        <div className="row justify-content-center">
          <div className="abt col-lg-8">
            
            <div className="ex-fom"></div>
          </div>
        </div>
      </section>
       {/*=====================Crypto Trading part!==================*/}
       <section className="rapid-sec container sec-space py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="sec-title">Our Commitment to Compliance</h2>
            <p>
              Kittrow is committed to being a trustworthy crypto platform. To
              achieve this, we have strict rules and regulations in place. We use
              the best practices from traditional finance and modern technology to
              ensure our platform is safe and secure. <br /> <br />
              We carefully select the cryptocurrencies we offer, the services we
              provide, and who can use our platform.
            </p>
          </div>
          <div className="col-md-6">
            <div className="img-bx">
              <img src="images/nnew.png" alt="" />
            </div>
          </div>
        </div>
      </section>
      {/*=====================Crypto Trading part!==================*/}
      {/*===================Exchange Part!==================*/}
      <section className="rapid-sec container sec-space py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="img-bx">
              <img src="images/image 16.png" alt="" />
            </div>
          </div>
          <div className="col-md-6">
            <h2 className="sec-title">About Kittrow</h2>
            <p>
              Cryptocurrency gives everyone a fair chance to participate in the
              economy. Kittrow wants to help over a billion people gain financial
              freedom through crypto. We're modernizing the old-fashioned financial
              system by offering a reliable platform for buying, selling, holding,
              and using cryptocurrencies. <br />
              <br />
              We're also building tools for crypto developers and working with
              others to create fair regulations for crypto around the world.
            </p>
          </div>
        </div>
      </section>
     
     
      {/*=====================Crypto Trading twopart!==================*/}
      <section className="container py-5">
        <div className="cryp-two-abt">
          <h2 className="sec-title ">
            Stay up to date with the latest Bitcoin and crypto news
          </h2>
          <p>
            Get the latest insights, trending stories and market updates direct to
            your inbox
          </p>
          <div className="col-md-12 btn-buy-abt">
            <button className="btn-abt" onClick={openContact}>Contact Us</button>
          </div>
        </div>
      </section>
    </>

    );
};

export default Whyus;
