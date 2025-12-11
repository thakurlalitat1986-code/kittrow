<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use App\Models\CommissionRate;

class CryptoConverterController extends Controller
{
    // Define API key and URLs for CoinMarketCap endpoints
    //private $apiKey = 'e10530ea-0285-4278-8c0b-4887327bf2be'; // Replace with your actual API key
    
    private $cryptoUrl = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest';
    private $currencyUrl = 'https://pro-api.coinmarketcap.com/v1/fiat/map';
    private $conversionUrl = 'https://pro-api.coinmarketcap.com/v1/tools/price-conversion';

    // Fetch cryptocurrency listings
    public function getCryptoListings()
    {   
        $apiKey = 'e10530ea-0285-4278-8c0b-4887327bf2be';
        $url = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest';
        $parameters = [
            'start' => '1',
            'limit' => '100', // Fetch top 50 cryptocurrencies
        ];

        $headers = [
            'Accepts: application/json',
            'X-CMC_PRO_API_KEY:'.$apiKey, // Replace with your actual API key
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
    

    // Fetch fiat currencies
        public function getFiatCurrencies()
        {
            $apiKey = 'e10530ea-0285-4278-8c0b-4887327bf2be';
            $url = 'https://pro-api.coinmarketcap.com/v1/fiat/map'; // Endpoint to fetch fiat currencies
            $parameters = []; // No parameters are required for this request
        
            $headers = [
                'Accepts: application/json',
                'X-CMC_PRO_API_KEY: '.$apiKey, // Replace with your actual API key
            ];
        
            $qs = http_build_query($parameters);
            $request = "{$url}?{$qs}";
        
            // Initialize cURL
            $curl = curl_init();
            curl_setopt_array($curl, [
                CURLOPT_URL => $request,
                CURLOPT_HTTPHEADER => $headers,
                CURLOPT_RETURNTRANSFER => true,
            ]);
        
            // Execute the cURL request and get the response
            $response = curl_exec($curl);
        
            // Check for cURL errors
            if ($response === false) {
                return response()->json(['error' => 'cURL error: ' . curl_error($curl)], 500);
            }
        
            curl_close($curl);
        
            // Decode the JSON response
            $data = json_decode($response, true);
        
            // Check for API errors
            if (isset($data['status']['error_code']) && $data['status']['error_code'] !== 0) {
                return response()->json(['error' => 'Failed to fetch fiat currencies. Error Code: ' . $data['status']['error_code']], 500);
            }
        
            // Prepare the response data
            $fiatCurrencies = [];
            foreach ($data['data'] as $fiat) {
                $fiatCurrencies[] = [
                    'id' => $fiat['id'],
                    'name' => $fiat['name'],
                    'symbol' => $fiat['symbol'],
                ];
            }
        
            // Return the fiat currencies
            return response()->json($fiatCurrencies, 200);
        }




    // Convert cryptocurrency to fiat currency
    public function convertCryptoToFiat(Request $request)
{
    // Get all commission rates
    $commissionRates = CommissionRate::all();

    // Get inputs
    $apiKey = 'e10530ea-0285-4278-8c0b-4887327bf2be';
    $cryptoSymbol = $request->input('cryptoSymbol');
    $fiatSymbol = $request->input('fiatSymbol');
    $amount = $request->input('amount');

    // Find matching commission rate based on cryptoSymbol and fiatSymbol
    $matchingCommissionRate = null;
    foreach ($commissionRates as $commissionRate) {
        $makePairs = explode('-', $commissionRate->makePairs);
        $commissionCrypto = $makePairs[0];
        $commissionFiat = $makePairs[1];

        if ($cryptoSymbol === $commissionCrypto && $fiatSymbol === $commissionFiat) {
            // Check if the amount falls within the commission rate's range
            list($minAmount, $maxAmount) = explode('-', $commissionRate->commission_rate);
            if ($amount >= $minAmount && $amount <= $maxAmount) {
                $matchingCommissionRate = $commissionRate;
                break;
            }
        }
    }

    // Prepare the API request to fetch conversion rates
    $headers = [
        'Accepts: application/json',
        'X-CMC_PRO_API_KEY: ' . $apiKey,
    ];

    $parameters = [
        'amount' => $amount,
        'symbol' => $cryptoSymbol,
        'convert' => $fiatSymbol,
    ];

    $qs = http_build_query($parameters);
    $requestUrl = "{$this->conversionUrl}?{$qs}";

    // Perform the API request to get the conversion rate
    $curl = curl_init();
    curl_setopt_array($curl, [
        CURLOPT_URL => $requestUrl,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
    ]);

    $response = curl_exec($curl);

    if ($response === false) {
        return response()->json(['error' => 'cURL error: ' . curl_error($curl)], 500);
    }

    curl_close($curl);

    // Decode the response from the API
    $data = json_decode($response, true);

    if (isset($data['status']['error_code']) && $data['status']['error_code'] !== 0) {
        return response()->json(['error' => 'Failed to fetch conversion data. Error Code: ' . $data['status']['error_code']], 500);
    }

    // Get the converted amount from the API response
    $convertedAmount = $data['data']['quote'][$fiatSymbol]['price'];

    // If no commission rate was found, return the converted amount as is
    if ($matchingCommissionRate === null) {
        return response()->json([
            'convertedAmount' => $convertedAmount,
            'commissionRate' => 'N/A', // Indicate that no commission is applied
            'commissionAmount' => 0,
        ], 200);
    }

    // Calculate the commission percentage
    $commissionPercentage = $matchingCommissionRate->commission_value;

    // Apply the commission to the converted amount
    $commissionAmount = ($commissionPercentage / 100) * $convertedAmount;
    $finalConvertedAmount = $convertedAmount - $commissionAmount;

    // Return the final amount after commission
    return response()->json([
        'convertedAmount' => $finalConvertedAmount,
        'commissionRate' => $commissionPercentage,
        'commissionAmount' => $commissionAmount,
    ], 200);
}

    
    // Convert fiat currency to cryptocurrency

public function convertFiatToCrypto(Request $request)
{
    // Get all commission rates
    $commissionRates = CommissionRate::all();

    // Get inputs
    $apiKey = 'e10530ea-0285-4278-8c0b-4887327bf2be';
    $fiatSymbol = $request->input('fiatSymbol');
    $cryptoSymbol = $request->input('cryptoSymbol');
    $amount = $request->input('amount');

    // Find matching commission rate based on fiatSymbol and cryptoSymbol
    $matchingCommissionRate = null;
    foreach ($commissionRates as $commissionRate) {
        $makePairs = explode('-', $commissionRate->makePairs);
        $commissionFiat = $makePairs[0];
        $commissionCrypto = $makePairs[1];

        if ($fiatSymbol === $commissionFiat && $cryptoSymbol === $commissionCrypto) {
            // Check if the amount falls within the commission rate's range
            list($minAmount, $maxAmount) = explode('-', $commissionRate->commission_rate);
            if ($amount >= $minAmount && $amount <= $maxAmount) {
                $matchingCommissionRate = $commissionRate;
                break;
            }
        }
    }

    // Prepare the API request to fetch conversion rates
    $headers = [
        'Accepts: application/json',
        'X-CMC_PRO_API_KEY: ' . $apiKey,
    ];

    $parameters = [
        'amount' => $amount,
        'symbol' => $fiatSymbol,
        'convert' => $cryptoSymbol,
    ];

    $qs = http_build_query($parameters);
    $requestUrl = "{$this->conversionUrl}?{$qs}";

    // Perform the API request to get the conversion rate
    $curl = curl_init();
    curl_setopt_array($curl, [
        CURLOPT_URL => $requestUrl,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
    ]);

    $response = curl_exec($curl);

    if ($response === false) {
        return response()->json(['error' => 'cURL error: ' . curl_error($curl)], 500);
    }

    curl_close($curl);

    // Decode the response from the API
    $data = json_decode($response, true);

    if (isset($data['status']['error_code']) && $data['status']['error_code'] !== 0) {
        return response()->json(['error' => 'Failed to fetch conversion data. Error Code: ' . $data['status']['error_code']], 500);
    }

    // Get the converted amount from the API response
    $convertedAmount = $data['data']['quote'][$cryptoSymbol]['price'];

    // If no commission rate was found, return the converted amount as is
    if ($matchingCommissionRate === null) {
        return response()->json([
            'convertedAmount' => $convertedAmount,
            'commissionRate' => 'N/A', // Indicate that no commission is applied
            'commissionAmount' => 0,
        ], 200);
    }

    // Calculate the commission percentage
    $commissionPercentage = $matchingCommissionRate->commission_value;

    // Apply the commission to the converted amount
    $commissionAmount = ($commissionPercentage / 100) * $convertedAmount;
    $finalConvertedAmount = $convertedAmount + $commissionAmount;

    // Return the final amount after commission
    return response()->json([
        'convertedAmount' => $finalConvertedAmount,
        'commissionRate' => $commissionPercentage,
        'commissionAmount' => $commissionAmount,
    ], 200);
}



    
    
}

