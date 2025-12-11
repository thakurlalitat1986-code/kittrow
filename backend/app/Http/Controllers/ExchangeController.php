<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Exchange;
use Illuminate\Support\Facades\Auth;

class ExchangeController extends Controller
{
    
    // New method to get all exchange records for the logged-in user
    public function index()
    {
        // Get authenticated user
        $user = Auth::user();

        // Retrieve all exchanges for the logged-in user
        $exchanges = Exchange::where('user_id', $user->id)->get();

        return response()->json(['data' => $exchanges], 200);
    }
    
   
    public function store(Request $request)
    {
        // Validate incoming request
        $request->validate([
            'wallet_address' => 'required|string',
            'from_crypto' => 'required|string',
            'to_crypto' => 'required|string',
            'amount' => 'required|numeric',
            'converted_amount' => 'required|numeric',
        ]);

        // Get authenticated user
        $user = Auth::user();

        // Create a new exchange record
        $exchange = Exchange::create([
            'user_id' => $user->id,
            'email' => $user->email,
            'wallet_address' => $request->wallet_address,
            'from_crypto' => $request->from_crypto,
            'to_crypto' => $request->to_crypto,
            'amount' => $request->amount,
            'converted_amount' => $request->converted_amount,
        ]);

        return response()->json(['message' => 'Exchange data stored successfully', 'data' => $exchange], 201);
    }
public function getExchanges(Request $request)
{
    // Check if a wallet_address is provided
    $walletAddress = $request->input('wallet_address');

    $query = Exchange::select('id', 'user_id', 'email', 'wallet_address', 'from_crypto', 'to_crypto', 'amount', 'converted_amount', 'created_at');

    if (!empty($walletAddress)) {
        // Fetch all records for the specific wallet address
        $query->where('wallet_address', $walletAddress);
    } else {
        // Fetch only the latest 4 records by default
        $query->orderBy('created_at', 'desc')->limit(4);
    }

    $exchanges = $query->get();

    // Return the response
    return response()->json(['data' => $exchanges], 200);
}

  
    
}
