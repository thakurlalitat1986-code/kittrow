import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons
import './PopUpModal.css';

const UpdatePassword = () => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const data = {
            current_password: currentPassword,
            new_password: newPassword,
            new_password_confirmation: confirmPassword,
        };

        try {
            const token = localStorage.getItem('token');

            const response = await axios.post('https://sofineer.com/kttoapi/api/update-password', data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            setSuccess(response.data.message);
        } catch (error) {
            if (error.response) {
                setError(error.response.data.error || error.response.data.message || 'An error occurred');
            } else {
                setError('Network error');
            }
        }
    };

    return (
        <div className="container   " id='new-pop-two'>
            <div className="row justify-content-center">
                <div className="col-md-12 logfrm bg-dark  rounded lrd">
                    <div className="card logfrm bg-dark">
                        <div className="card-body logfrm px-4">
                            <div class="row d-flex">
                            <div class="col-md-4">

                            </div>
                            <div class="col-md-8 p-0"> 
                \             </div>
                            </div>              
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3 row">
                                    <label className="col-sm-4 txt-up col-form-label">Current Password</label>
                                    <div className="col-sm-8 p-0">
                                        <div className="input-group">
                                            <input
                                                type={showCurrentPassword ? 'text' : 'password'}
                                                className="form-control-login upd"
                                                value={currentPassword}
                                                onChange={(e) => setCurrentPassword(e.target.value)}
                                                placeholder="Enter current password"
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            >
                                                <i className={showCurrentPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3 row">
                                    <label className="col-sm-4 txt-up col-form-label">New Password</label>
                                    <div className="col-sm-8 p-0">
                                        <div className="input-group">
                                            <input
                                                type={showNewPassword ? 'text' : 'password'}
                                                className="form-control-login upd"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                placeholder="Enter new password"
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => setShowNewPassword(!showNewPassword)}
                                            >
                                                <i className={showNewPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3 row">
                                    <label className="col-sm-4 txt-up col-form-label">Confirm New Password</label>
                                    <div className="col-sm-8 p-0">
                                        <div className="input-group">
                                            <input
                                                type={showConfirmPassword ? 'text' : 'password'}
                                                className="form-control-login upd"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="Confirm new password"
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            >
                                                <i className={showConfirmPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {error && <div className="alert alert-danger">{error}</div>}
                                {success && <div className="alert alert-success">{success}</div>}
                                <div class="row d-flex"><div class="col-md-4"></div><div class="col-md-8 p-0">  <button id='btns-form' type="submit" className="btn btn-primary bg-white text-black border-0  p-3 w-50 float-start me-0">Update Password</button></div></div>         
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdatePassword;
