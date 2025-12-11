<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KYC Verification</title>
    <!-- Sumsub JavaScript SDK -->
    <script src="https://cdn.sumsub.com/idensic/static/sumsub-kyc.min.js"></script>
</head>
<body>

<button id="startKycButton">Start KYC Verification</button>

<script>
    document.getElementById('startKycButton').addEventListener('click', function() {
        // Fetch the access token from the backend
        fetch("{{ route('kyc.token') }}")
            .then(response => response.json())
            .then(data => {
                if (!data.token) {
                    console.error('No token received:', data);
                    return;
                }

                const accessToken = data.token;

                // Initialize Sumsub Widget
                const applicantOptions = {
                    lang: 'en',
                };

                const onMessage = (type, payload) => {
                    console.log('Message type:', type, 'Payload:', payload);
                };

                const onError = (error) => {
                    console.error('Sumsub error:', error);
                };

                SumSub.init(accessToken, applicantOptions, onMessage, onError).launch('#startKycButton');
            })
            .catch(error => console.error('Error fetching token:', error));
    });
</script>

</body>
</html>
