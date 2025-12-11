import React, { useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './PopUpModal.css';

const ForgotPasswordModal = ({ isOpen, onRequestClose }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const resetFields = () => {
    setEmail('');
    setMessage('');
    setError('');
    setLoading(false);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    setLoading(true);

    try {
      await axios.post('https://sofineer.com/kttoapi/api/password/forgot', { email }, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      setMessage('A reset link has been sent to your email.');
      setTimeout(() => {
        resetFields(); // Clear all fields
        onRequestClose(); // Close the modal
      }, 3000); // 3 seconds
    } catch (error) {
      console.error(error.response?.data || error);
      setError('Failed to send reset link. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    resetFields(); // Clear all fields when modal is closed
    onRequestClose();
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={handleClose} className="modal-card">
      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-md-8 logfrm lrd bg-dark p-3 rounded mt-5">
            <div className="row">
              {/* Image section */}
              <div className="col-md-6 d-flex justify-content-center align-items-center">
                <img src="/kittrow/images/buy-c.png" alt="Logo 1" className="img-fluid" />
              </div>

              {/* Form section */}
              <div className="col-md-6">
                <div className="card logfrm bg-dark">
                  <div className="col-12 px-5">
                    <button 
                      type="button" 
                      onClick={handleClose} 
                      className="close" 
                      aria-label="Close" 
                      style={{ marginLeft: 'auto' }}
                    >
                      <span>×</span>
                    </button>
                  </div>
                  <div className="card-body">
                    <h2 className="card-title text-center fs-3 pb-3">Forgot Password</h2>
                    <p className="m-2">Enter your email below and we'll send you a link to reset your password.</p>
                    <form onSubmit={handleResetPassword}>
                      <div className="form-group">
                        <input
                          type="email"
                          className="form-control-login w-100"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      {error && <p className="text-danger">{error}</p>}
                      {message && (
                        <div className="alert alert-success mt-3">
                          {message}
                        </div>
                      )}
                      <button id="btns-frm" type="submit" className="btn btn-primary bg-white w-100" disabled={loading}>
                        {loading ? 'Sending...' : 'Reset Password'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ForgotPasswordModal;
