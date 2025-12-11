import React from 'react';
import './Howwork.css';
import 'bootstrap/dist/css/bootstrap.min.css';
//import Demo from '../components/Demo';
import OrderExchange from '../components/OrderExchange';
import RequestForm from '../components/RequestForm';


function Howworks() {
 

  return (
    <div id="hwrks">
  <section className="container" >
    <div className="row justify-content-center">
      <div className="exchange-new col-lg-8">
        <h1 className="text-center b-txt">
          How does <strong>Kitrow exchange</strong> work
        </h1>
      </div>
    </div>
  </section>
  {/*=====================Crypto Trading part!==================*/}
  <section className="container">
    <div className="cryp-t">
      <h2 className="sec-title">Exchange Crypto</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="bx-wrp">
            <div className="img-bx">
              <img src="images/currency.png" alt="" />
            </div>
            <h3>Fill in exchange details</h3>
            <p>
              Choose an exchange pair from the list. There are more than 50,000
              of them, so you will definitely find one that you want.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="bx-wrp">
            <div className="img-bx">
              <img src="images/deposit.png" alt="" />
            </div>
            <h3>Make a deposit</h3>
            <p>
              Check all exchange details, get an estimated transaction time, and
              send your funds to our one-time deposit address.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="bx-wrp">
            <div className="img-bx">
              <img src="images/coin.png" alt="" />
            </div>
            <h3>Receive crypto</h3>
            <p>
              Enjoy the ChangeNOW magic. We'll find the best possible exchange
              rate, swap your assets, and send them back to you in a few
              minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/*============Rapid sectio!=================*/}
  <section className="container">
    <div className="row justify-content-center">
      <div className="exchange-new col-lg-8">
        <h1 className="text-center b-txt">
          Time to <strong>Try Now</strong>
        </h1>
        <div className="text-center ypt" style={{ color: "#fff" }}>
        <OrderExchange /> 

        </div>
      </div>
    </div>
  </section>
  {/*===================Exchange part here!=====================*/}
  <section className="rapid-sec container sec-space">
    <div className="row align-items-center">
      <div className="col-md-6">
        <div className="img-bx">
          <img src="images/buy-c.png" alt="" />
        </div>
      </div>
      <div className="col-md-6">
        <h2 className="sec-title">Leading Crypto</h2>
        <p>
          You can buy any crypto with more than 50 fiat currencies using your
          Visa or MasterCard
        </p>
      </div>
    </div>
  </section>
  {/*============new section!=================*/}
  <section className="rapid-sec container sec-space">
            <div className="row align-items-center">
                <div className="col-md-6">
                    <h2 className="sec-title">Contact us</h2>
                    <p>
                        If you have any questions, concerns or suggestions, feel free to
                        contact us
                    </p>
                </div>
                <RequestForm /> 
            </div>
        </section>
 
</div>

  );
}

export default Howworks;
