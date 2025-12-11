import React, { useState } from 'react';
import axios from 'axios';

const KycVerification = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const startKycVerification = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.get('https://sofineer.com/kttoapi/api/kyc/token');
            const { token } = response.data;

            if (!token) {
                throw new Error('No token received');
            }

            const applicantOptions = { lang: 'en' };

            const onMessage = (type, payload) => {
                console.log('Message type:', type, 'Payload:', payload);
            };

            const onError = (error) => {
                console.error('Sumsub error:', error);
            };

            if (window.SumSub) {
                window.SumSub.init(token, applicantOptions, onMessage, onError).launch('#startKycButton');
            } else {
                throw new Error('Sumsub SDK not loaded');
            }
        } catch (error) {
            console.error('Error fetching token:', error);
            setError('Failed to start KYC verification. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>KYC Verification</h1>
            <button id="startKycButton" onClick={startKycVerification} disabled={loading}>
                {loading ? 'Loading...' : 'Start KYC Verification'}
            </button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default KycVerification;
