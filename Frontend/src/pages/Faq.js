import React from 'react';
import './5pagescommon.css';

function Faq() {

  return (
    <div>
    <section className='container cont-p sec-space'>
	
	<div className='row justify-content-center'>
		
		<div className='col-sm-10'>
		
			<div className='sup-fm-part'>
				<h3 className='c-title'>FAQs</h3>
				
				<div className="accordion" id="accordionExample">
						<h4>About</h4>
					  <div className="accordion-item">
						<h2 className="accordion-header" id="headingOne">
						  <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
							What is Kitrow?
						  </button>
						</h2>
						<div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
						  <div className="accordion-body">
								<p>Kitrow is a simple and fast instant cryptocurrency exchange service. You do not need to register, and your exchange will have no limits. We'll quickly convert more than 905 coins for you without charging any additional or hidden fees.</p>
							</div>
						</div>
					  </div>
					  <div className="accordion-item">
						<h2 className="accordion-header" id="headingTwo">
						  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
							How does Kitrow work?
						  </button>
						</h2>
						<div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
						  <div className="accordion-body">
							<p>Kitrow is integrated into multiple cryptocurrency trading platforms, including Binance, Bitfinex, HTX, OKEx, and Kucoin. At the moment of the trade, we’ll choose the best exchange rate on the market at any given moment and offer it to you.</p>
							</div>
						</div>
					  </div>
					  <div className="accordion-item">
						<h2 className="accordion-header" id="headingThree">
						  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
							Why trust us?
						  </button>
						</h2>
						<div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
						  <div className="accordion-body">
							<p>Created by a team of experienced blockchain developers, Kitrow is a fully secure service with a twist — we’re completely registration-free. This allows our clients to avoid identification or financial theft. We offer the best rates on the market, as we use reliable cryptocurrency trading platforms.</p>
						  </div>
						</div>
					  </div>
					  
					  <br /><br />
					  <h4>Cryptocurrency Exchange Process</h4>
					  
				</div>
				
			</div>
		</div>
		
		
	</div>
	
</section>
    </div>
  );
}

export default Faq;
