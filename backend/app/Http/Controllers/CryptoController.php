<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CryptoController extends Controller
{
    public function index()
    {
        $url = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest';
        $parameters = [
            'start' => '1',
            'limit' => '25', // Fetch top 50 cryptocurrencies
            'convert' => 'USD' // Ensure you get USD prices
        ];

        $headers = [
            'Accepts: application/json',
            'X-CMC_PRO_API_KEY: e10530ea-0285-4278-8c0b-4887327bf2be', // Replace with your actual API key
        ];

        $qs = http_build_query($parameters);
        $request = "{$url}?{$qs}";

        $curl = curl_init();
        curl_setopt_array($curl, [
            CURLOPT_URL => $request,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
        ]);

        $response = curl_exec($curl);

        // Check for cURL errors
        if ($response === false) {
            return response()->json(['error' => 'cURL error: ' . curl_error($curl)], 500);
        }

        curl_close($curl);

        $data = json_decode($response, true);

        // Check for API errors
        if (isset($data['status']['error_code']) && $data['status']['error_code'] !== 0) {
            return response()->json(['error' => 'Failed to fetch data from CoinMarketCap. Error Code: ' . $data['status']['error_code']], 500);
        }

        // Prepare the response data, ensuring unique symbols and ordered by rank
        $cryptos = [];
        foreach ($data['data'] as $crypto) {
            $cryptos[$crypto['symbol']] = [
                'rank' => $crypto['cmc_rank'],
                'name' => $crypto['name'],
                'symbol' => $crypto['symbol'],
                'price' => $crypto['quote']['USD']['price'],
                'logo' => "https://s2.coinmarketcap.com/static/img/coins/64x64/{$crypto['id']}.png", // Construct logo URL
            ];
        }

        // Convert associative array to a simple array
        $cryptos = array_values($cryptos);

        return response()->json($cryptos, 200);
    }
}
