import React, { useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './PopUpModal.css';
import './Allcommon.css';    


const LoginModal = ({ isOpen, onRequestClose, setAuth, setRole, onForgotPassword, onSignupClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('https://sofineer.com/kttoapi/api/login', {
        email,
        password,
      });

      const { token, user } = response.data;

      setAuth(token); // Set the token in state
      setRole(user.role); // Set the role in state
      localStorage.setItem('token', token); // Store token in localStorage
      localStorage.setItem('role', user.role); // Store role in localStorage

      setSuccess('Logged in successfully!'); // Set success message

      // Clear the input fields
      setEmail('');
      setPassword('');

      // Delay navigation to allow the message to be visible
      setTimeout(() => {
        setSuccess(''); // Clear success message after a delay
        navigate('dashboard');
        onRequestClose();
      }, 2000); // Adjust the timeout as needed

    } catch (error) {
      setError('Invalid email or password. Please try again.');
      console.error("Login failed", error);

      // Clear the error message after a delay
      setTimeout(() => {
        setError('');
      }, 3000); // Error message will disappear after 3 seconds
    }
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose} className="modal-dialog-centered">
      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-md-7 logfrm lrd p-3 bg-dark mt-5 rounded">
            <div className="card logfrm bg-dark">
              <div className="col-12 px-5 mt-3">
                <button 
                  type="button" 
                  onClick={onRequestClose} 
                  className="close" 
                  aria-label="Close" 
                  style={{ marginLeft: 'auto' }}
                >
                  <span>×</span>
                </button>
              </div>
              <div className="card-body logfrm">
                <h2 className="text-center mb-4 fs-3 lohed">Login</h2>

                {/* Display Error Alert */}
                {error && <div className="alert alert-danger text-center">{error}</div>}

                {/* Display Success Alert */}
                {success && <div className="alert alert-success text-center">{success}</div>}

                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-12">
                    <input 
                      type="email" 
                      placeholder="Email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                      className="form-control-login  w-100"  
                    />
                  </div>
                  <div className="col-12">
                    <input 
                      type="password" 
                      placeholder="Password" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)} 
                      required 
                      className="form-control-login   w-100" 
                    />
                  </div>
                  <div className="col-12 frgt">
                    <button type="button" onClick={onForgotPassword} className="btn btn-link">Forgot Password?</button>
                  </div>
                  <div className="col-12">
                    <button id='btns-frm' type="submit" className="btn btn-primary bg-white w-100">Login</button>
                  </div>
                  <div className="col-12 text-center mt-3">
                    Don’t have an account? 
                    <button type="button" onClick={onSignupClick} className="btn btn-link">Sign up now!</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default LoginModal;
