import React from "react";
import "./Success.css"; // import the CSS file

const Success = () => {
  return (
    <div className="thankyoucontent-main">

    <div className="thankyoucontent">
      <div className="wrapper-1">
        <div className="wrapper-2">
          <img
            src="https://i.ibb.co/Lkn7rkG/thank-you-envelope.png"
            alt="thank-you-envelope"
            border="0"
          />
          <h1>Thank you!</h1>
          <p>For contacting us, we will reply promptly</p>
          <p>Once your message is received.</p>
          <button className="go-home">
            <a href="/kittrow">Back to home</a>
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Success;
