import React from 'react';
import './5pagescommon.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import RequestForm from '../components/RequestForm';

const Support = () => {
    return (
        <div id="sprt">
           <section className="container cont-p sec-space ">
          <div className="row justify-content-center align-items-center">
          <RequestForm /> 

            <div className="col-sm-4">
              {/* <h3 className="c-title">Lets get in touch</h3>
              <h5>
                <strong>Email</strong>
                help@kitrow.io
              </h5>
              <h5>
                <strong>Website</strong>
                https//kitrow.io
              </h5> */}
            </div>

          </div>
        </section>

        </div>
    );
};

export default Support;
