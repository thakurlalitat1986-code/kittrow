import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; // Ensure Bootstrap is imported for styling
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Import eye icons from react-icons
import './ResetPassword.css';

const ResetPassword = () => {
  const { token } = useParams(); // Get the token from the URL
  const location = useLocation(); // To get the email query parameter
  const navigate = useNavigate();

  // Extract email from query parameters
  const email = new URLSearchParams(location.search).get('email');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // State to toggle confirm password visibility

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch('https://sofineer.com/kttoapi/api/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        //   token: token,
        }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        setSuccess(data.message); // Show success message
        // Redirect or show success message
        setTimeout(() => {
          navigate('/'); // Redirect after successful reset
        }, 5000);
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      console.error('Request Error:', err); // Log any network-related errors
      setError('An error occurred. Please try again later.');
    }
  };
  
  

  useEffect(() => {
    // Optionally, validate token and email on component mount
  }, [token, email]);

  return (
    <div className="container pb-5">
      <div className="row justify-content-center mt-5">
        <div className="col-md-7 logfrm lrd p-3 bg-dark mt-5 rounded">
          <div className="card logfrm bg-dark">
            <div className="col-12 px-5 mt-3">
              <h2 className="text-center mb-4 fs-3 lohed">Reset Your Password</h2>

              {/* Display Error Alert */}
              {error && <div className="alert alert-danger text-center">{error}</div>}

              {/* Display Success Alert */}
              {success && <div className="alert alert-success text-center">{success}</div>}

              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-12">
                  <label>Password:</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="form-control-login w-100" placeholder='Enter New Password'
                    />
                    <span className="input-group-text evy" onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer' }}>
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </div>
                <div className="col-12">
                  <label>Confirm Password:</label>
                  <div className="input-group">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="form-control-login w-100" placeholder='Confirm Password'
                    />
                    <span className="input-group-text evy" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ cursor: 'pointer' }}>
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </div>
                <div className="col-12 mb-3">
                  <button type="submit" className="btn btn-primary bg-sucess w-100">Reset Password</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
