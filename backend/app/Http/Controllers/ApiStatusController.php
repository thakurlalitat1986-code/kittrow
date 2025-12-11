<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ApiStatusController extends Controller
{
    public function getApplicantStatus()
    {
        // Retrieve credentials from the .env file
        $appToken = env('SUMSUB_APP_TOKEN');
        $secretKey = env('SUMSUB_SECRET_KEY');

        // Generate a signature (this is a hypothetical example)
        // Check the Sumsub documentation for the exact signing method if needed
        $signature = hash_hmac('sha256', $appToken, $secretKey); // This is just an example

        // Define the API URL
        $url = 'https://api.sumsub.com/resources/applicants/676ea09482d9604a7e766d5e/status';

        // Send the GET request with the necessary header and signature
        $response = Http::withHeaders([
            'X-App-Token' => $appToken,  // Add the token here
            'X-Signature' => $signature, // Assuming you need to add a signature (check Sumsub docs)
        ])->get($url);

        // Log the response for debugging
        Log::debug('API Response:', ['status' => $response->status(), 'body' => $response->body()]);

        // Check if the request was successful
        if ($response->successful()) {
            // Decode the JSON response
            $data = $response->json();

            // Return the response data as JSON
            return response()->json($data);
        } else {
            // Handle the error
            return response()->json([
                'error' => 'Failed to fetch data', 
                'status' => $response->status(),
                'response' => $response->body(), // Log the raw body for debugging
            ]);
        }
    }
}
