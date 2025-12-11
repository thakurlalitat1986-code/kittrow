<html>
<head>
    <title>WebSDK CDN Example</title>
</head>
<body>
    <script src="https://code.jquery.com/jquery-latest.min.js"></script>
    <script src="https://static.sumsub.com/idensic/static/sns-websdk-builder.js"></script>

    <h1>WebSDK CDN Example</h1>

    <div id="sumsub-websdk-container"></div>
    <p style="text-align:center;">
        <button id="start-button" class="element-button">Start verification</button>
    </p>

    <script>
        function launchWebSdk(accessToken) {
            let snsWebSdkInstance = snsWebSdk
                .init(accessToken, () => getNewAccessToken())
                .withConf({
                    lang: "en",
                    theme: "dark" // "light" is also an option
                })
                .withOptions({ addViewportTag: false, adaptIframeHeight: true })
                .on("idCheck.onStepCompleted", (payload) => {
                    console.log("onStepCompleted", payload);
                })
                .on("idCheck.onError", (error) => {
                    console.log("onError", error);
                })
                .build();

            snsWebSdkInstance.launch("#sumsub-websdk-container");
        }

        function getNewAccessToken() {
            return Promise.resolve("{{ $accessToken }}");  // Laravel Blade will inject the token here
        }

        jQuery(document).ready(function ($) {
            $("#start-button").click(() => {
                launchWebSdk("{{ $accessToken }}");  // Ensure the accessToken is correctly passed from the controller
            });
        });
    </script>
</body>
</html>
