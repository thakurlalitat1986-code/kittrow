import React from 'react';
import './About.css';
import '../components/Allcommon.css';    

import 'bootstrap/dist/css/bootstrap.min.css';
import { useTranslation } from 'react-i18next';


const About = () => {

  const { t } = useTranslation(); // i18next hook to get translations

  // Handle language change
  
    return (
        <>
  <section className="container">
    <div className="row justify-content-center">
      <div className="abt col-lg-8">
        <h2 className="sec-title-abt ">
          {" "}
          Drive the world towards cryptocurrency adoption.
        </h2>
        <div className="ex-fom"></div>
      </div>
    </div>
  </section> 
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
  <section className="container">
    <div className="cryp-t">
      <h2 className="sec-title">Our executive team</h2>
      <div className="row ">
        <div className="col-md-4 ">
          <div className="card">
            <img src="images/image.png" className="card-img-top" alt="..." />
            <div className="card-body">
              <h2 className="sec-title">Ben</h2>
              <p className="card-text">
                Co-Founder &amp; Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 ">
          <div className="card">
            <img
              src="images/image (3).png"
              className="card-img-top"
              alt="..."
            />
            <div className="card-body">
              <h2 className="sec-title">Simone</h2>
              <p className="card-text">
                Co-Founder &amp; Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 ">
          <div className="card">
            <img
              src="images/image (1).png"
              className="card-img-top"
              alt="..."
            />
            <div className="card-body">
              <h2 className="sec-title">Melisa</h2>
              <p className="card-text">
                Co-Founder &amp; Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="row pt-5">
        <div className="col-md-4 ">
          <div className="card">
            <img src="images/image.png" className="card-img-top" alt="..." />
            <div className="card-body">
              <h2 className="sec-title">Ben</h2>
              <p className="card-text">
                Co-Founder &amp; Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 ">
          <div className="card">
            <img
              src="images/image (3).png"
              className="card-img-top"
              alt="..."
            />
            <div className="card-body">
              <h2 className="sec-title">Simone</h2>
              <p className="card-text">
                Co-Founder &amp; Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 ">
          <div className="card">
            <img
              src="images/image (1).png"
              className="card-img-top"
              alt="..."
            />
            <div className="card-body">
              <h2 className="sec-title">Melisa</h2>
              <p className="card-text">
                Co-Founder &amp; Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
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
        <button className="btn-abt">Subscribe Now</button>
      </div>
    </div>
  </section>
</>

    );
};

export default About;
