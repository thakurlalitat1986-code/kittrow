import React, { useEffect } from 'react';

const BootstrapModal = ({ showModal, onClose }) => {
  useEffect(() => {
    // Disable scrolling when the modal is open
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showModal]);

  return (
    <div
      className={`modal fade  ${showModal ? 'show' : ''}`}
      style={{
        display: showModal ? 'block' : 'none',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dim the background
      }}
      tabIndex="-1"
      role="dialog"
      aria-labelledby="modalTitle"
      aria-hidden={!showModal}
      
    >
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content col-md-6 mx-auto" id="myfrfmdl">
          <div className="modal-header rfhdr">
            <h5 className="modal-title" id="modalTitle">Get Your Code</h5>
            <button type="button" className="btn-close rfclsbt" data-bs-dismiss="modal" aria-label="Close"  onClick={onClose} style={{
        position: "absolute" // Background color
        // Pointer on hover
    }}></button>
          </div>
          <div className="modal-body">
            <p>Enter your email and set a password to generate your unique code.</p>
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Set Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Set your password"
                  required
                />
              </div>
            </form>
          </div>
          <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>Close</button>

          <button type="button" className="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootstrapModal;
