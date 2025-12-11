<?php

namespace App\Services;

use GuzzleHttp\Client;
use GuzzleHttp\Exception\GuzzleException;
use RuntimeException;

class SumsubService
{
    protected const BASE_URL = 'https://api.sumsub.com';

    protected Client $guzzleClient;
    protected string $appToken;
    protected string $secretKey;

    // Constructor without parameters
    public function __construct()
    {
        // Fetch credentials from the Laravel config file
        $this->appToken = config('services.sumsub.app_token');
        $this->secretKey = config('services.sumsub.secret_key');

        // Initialize the Guzzle HTTP client with the base URL
        $this->guzzleClient = new Client(['base_uri' => self::BASE_URL]);
    }

    /**
     * Create an applicant.
     *
     * @param string $externalUserId
     * @param string $levelName
     * @throws RuntimeException
     * @return string Applicant ID
     */
    public function createApplicant(string $externalUserId, string $levelName): string
    {
        $requestBody = [
            'externalUserId' => $externalUserId,
        ];

        $url = '/resources/applicants?' . http_build_query(['levelName' => $levelName]);

        $request = (new \GuzzleHttp\Psr7\Request('POST', $url))
            ->withHeader('Content-Type', 'application/json')
            ->withBody(\GuzzleHttp\Psr7\Utils::streamFor(json_encode($requestBody)));

        $response = $this->sendRequest($request);
        $body = $this->parseBody($response);

        return $body['id'];
    }

    /**
     * Add a document to an applicant.
     *
     * @param string $applicantId
     * @param string $filePath
     * @param array $metadata
     * @throws RuntimeException
     * @return string Image ID
     */
    public function addDocument(string $applicantId, string $filePath, array $metadata): string
    {
        $multipart = new \GuzzleHttp\Psr7\MultipartStream([
            [
                'name' => 'metadata',
                'contents' => json_encode($metadata),
            ],
            [
                'name' => 'content',
                'contents' => fopen($filePath, 'r'),
            ],
        ]);

        $url = '/resources/applicants/' . urlencode($applicantId) . '/info/idDoc';
        $request = (new \GuzzleHttp\Psr7\Request('POST', $url))
            ->withBody($multipart);

        $response = $this->sendRequest($request);

        return $response->getHeader('X-Image-Id')[0] ?? '';
    }

    /**
     * Get the verification status of an applicant.
     *
     * @param string $applicantId
     * @throws RuntimeException
     * @return array
     */
    public function getApplicantStatus(string $applicantId): array
    {
        $url = '/resources/applicants/' . urlencode($applicantId) . '/requiredIdDocsStatus';
        $request = new \GuzzleHttp\Psr7\Request('GET', $url);

        $response = $this->sendRequest($request);
        return $this->parseBody($response);
    }

    /**
     * Generate an access token for an applicant.
     *
     * @param string $externalUserId
     * @param string $levelName
     * @throws RuntimeException
     * @return array
     */
    public function getAccessToken(string $externalUserId, string $levelName): array
    {
        $url = '/resources/accessTokens?' . http_build_query(['userId' => $externalUserId, 'levelName' => $levelName]);
        $request = new \GuzzleHttp\Psr7\Request('POST', $url);

        $response = $this->sendRequest($request);
        return $this->parseBody($response);
    }

    /**
     * Send an HTTP request and handle the response.
     *
     * @param \Psr\Http\Message\RequestInterface $request
     * @throws RuntimeException
     * @return \Psr\Http\Message\ResponseInterface
     */
    protected function sendRequest(\Psr\Http\Message\RequestInterface $request): \Psr\Http\Message\ResponseInterface
    {
        $now = time();
        $request = $request->withHeader('X-App-Token', $this->appToken)
            ->withHeader('X-App-Access-Sig', $this->createSignature($request, $now))
            ->withHeader('X-App-Access-Ts', $now);

        try {
            $response = $this->guzzleClient->send($request);
            if ($response->getStatusCode() != 200 && $response->getStatusCode() != 201) {
                throw new RuntimeException('Invalid status code received: ' . $response->getStatusCode() . '. Body: ' . $response->getBody());
            }

            return $response;
        } catch (GuzzleException $e) {
            throw new RuntimeException('Error occurred during the request', 0, $e);
        }
    }

    /**
     * Create a signature for the request.
     *
     * @param \Psr\Http\Message\RequestInterface $request
     * @param int $ts
     * @return string
     */
    protected function createSignature(\Psr\Http\Message\RequestInterface $request, int $ts): string
    {
        return hash_hmac('sha256', $ts . strtoupper($request->getMethod()) . $request->getUri() . $request->getBody(), $this->secretKey);
    }

    /**
     * Parse the JSON response from the API.
     *
     * @param \Psr\Http\Message\ResponseInterface $response
     * @throws RuntimeException
     * @return array
     */
    protected function parseBody(\Psr\Http\Message\ResponseInterface $response): array
    {
        $data = (string)$response->getBody();
        $json = json_decode($data, true, JSON_THROW_ON_ERROR);

        if (!is_array($json)) {
            throw new RuntimeException('Invalid response received: ' . $data);
        }

        return $json;
    }
}
