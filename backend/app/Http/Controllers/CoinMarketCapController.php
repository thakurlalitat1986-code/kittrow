<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use App\Models\CommissionRate;

class CoinMarketCapController extends Controller
{
    private $apiKey = 'e10530ea-0285-4278-8c0b-4887327bf2be'; // Replace with your actual API key
    private $cryptoUrl = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest';
    private $currencyUrl = 'https://pro-api.coinmarketcap.com/v1/fiat/map';
    private $conversionUrl = 'https://pro-api.coinmarketcap.com/v1/tools/price-conversion';

    // Fetch cryptocurrency listings
    public function getCryptoListings()
    {
        try {
            $response = Http::withHeaders([
                'X-CMC_PRO_API_KEY' => $this->apiKey
            ])->get($this->cryptoUrl);

            $data = $response->json();

            if (isset($data['status']['error_code']) && $data['status']['error_code'] == 0) {
                $cryptoData = array_map(function($crypto) {
                    return [
                        'id' => $crypto['id'],
                        'name' => $crypto['name'],
                        'symbol' => $crypto['symbol'],
                         'logo' => "https://s2.coinmarketcap.com/static/img/coins/64x64/{$crypto['id']}.png", // Construct logo URL
                    ];
                }, $data['data']);

                return response()->json($cryptoData);
            } else {
                return response()->json(['error' => 'Failed to fetch cryptocurrency data'], 500);
            }
        } catch (\Exception $e) {
            return response()->json(['error' => 'API request failed: ' . $e->getMessage()], 500);
        }
    }

    // Fetch fiat currencies
    public function getFiatCurrencies()
    {
        try {
            $response = Http::withHeaders([
                'X-CMC_PRO_API_KEY' => $this->apiKey
            ])->get($this->currencyUrl);

            $data = $response->json();

            if (isset($data['status']['error_code']) && $data['status']['error_code'] == 0) {
                $fiatData = array_map(function($fiat) {
                    return [
                        'id' => $fiat['id'],
                        'name' => $fiat['name'],
                        'symbol' => $fiat['symbol'],
                    ];
                }, $data['data']);

                return response()->json($fiatData);
            } else {
                return response()->json(['error' => 'Failed to fetch fiat currencies'], 500);
            }
        } catch (\Exception $e) {
            return response()->json(['error' => 'API request failed: ' . $e->getMessage()], 500);
        }
    }

    // Convert cryptocurrency to fiat currency
   // Convert cryptocurrency to fiat currency
public function convertCryptoToFiat(Request $request)
{
    $validated = $request->validate([
        'cryptoId' => 'required|integer', // Cryptocurrency ID
        'amount' => 'required|numeric|min:0.01', // Amount in cryptocurrency
        'currencyId' => 'required|integer', // Fiat currency ID
    ]);

    try {
        $response = Http::withHeaders([
            'X-CMC_PRO_API_KEY' => $this->apiKey
        ])->get($this->conversionUrl, [
            'amount' => $validated['amount'],
            'id' => $validated['cryptoId'], // Convert from cryptocurrency
            'convert_id' => $validated['currencyId'] // To fiat currency
        ]);

        $data = $response->json();

        if (isset($data['status']['error_code']) && $data['status']['error_code'] == 0) {
            $currencySymbol = $data['data']['quote'][$validated['currencyId']]['currency_symbol'] ?? '';
            $convertedPrice = $data['data']['quote'][$validated['currencyId']]['price'] ?? null;

            // Only display the converted amount if it's available
            if ($convertedPrice) {
                return response()->json([
                    'convertedAmount' => number_format($convertedPrice, 2),
                    'currencySymbol' => $currencySymbol,
                ]);
            } else {
                return response()->json(['error' => 'Conversion data is unavailable.'], 500);
            }
        } else {
            $errorMessage = $data['status']['error_message'] ?? 'Conversion failed';
            return response()->json(['error' => $errorMessage], 500);
        }
    } catch (\Exception $e) {
        return response()->json(['error' => 'API request failed: ' . $e->getMessage()], 500);
    }
}

    // Convert fiat currency to cryptocurrency
    public function convertFiatToCrypto(Request $request)
    {
        $validated = $request->validate([
            'currencyId' => 'required|integer', // Fiat currency ID
            'amount' => 'required|numeric', // Amount in fiat currency
            'cryptoId' => 'required|integer', // Cryptocurrency ID
        ]);

        try {
            $response = Http::withHeaders([
                'X-CMC_PRO_API_KEY' => $this->apiKey
            ])->get($this->conversionUrl, [
                'amount' => $validated['amount'],
                'id' => $validated['currencyId'], // Convert from fiat currency
                'convert_id' => $validated['cryptoId'] // To cryptocurrency
            ]);

            $data = $response->json();

            if (isset($data['status']['error_code']) && $data['status']['error_code'] == 0) {
                $cryptoSymbol = $data['data']['quote'][$validated['cryptoId']]['currency_symbol'] ?? 'N/A';
                $convertedAmount = $data['data']['quote'][$validated['cryptoId']]['price'] ?? null;

                return response()->json([
                    'convertedAmount' => number_format($convertedAmount, 8), // Higher precision for crypto
                    'cryptoSymbol' => $cryptoSymbol,
                ]);
            } else {
                $errorMessage = $data['status']['error_message'] ?? 'Conversion failed';
                return response()->json(['error' => $errorMessage], 500);
            }
        } catch (\Exception $e) {
            return response()->json(['error' => 'API request failed: ' . $e->getMessage()], 500);
        }
    }
}
