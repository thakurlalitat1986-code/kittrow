// LoginForm.js
import React, { useState } from 'react';
import axios from 'axios';

const LoginForm = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login', { email, password });
            if (response.data) {
                const { email } = response.data; // Ensure this matches your API response
                onLogin(email); // Pass the email to the parent component
            }
        } catch (error) {
            setError('Login failed. Please check your credentials.');
            console.error(error);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '400px', margin: 'auto', marginTop: '50px' }}>
            <div className="card-body ">
                <h5 className="card-title text-center ">Login</h5>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <button type="submit" className="btn btn-primary btn-block">Login</button>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;
