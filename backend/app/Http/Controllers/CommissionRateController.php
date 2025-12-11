<?php

namespace App\Http\Controllers;

use App\Models\CommissionRate;
use Illuminate\Http\Request;

class CommissionRateController extends Controller
{
    // List all commission rates
    public function index()
    {
        // Return all commission rates as JSON
        $commissionRates = CommissionRate::all();
        return response()->json($commissionRates);
    }

    // Store a new commission rate or update it if it already exists
    public function store(Request $request)
    {
        // Validate the incoming data
        $request->validate([
            'commission_rate' => 'required|string|min:0|max:100', // Validations for commission rate
            'commission_value' => 'required|numeric|min:0', // Removed the max validation if the commission value can be greater than 100
            'makePairs' => 'required|string|min:0|max:100',
        ]);
       
            // If no record exists, create a new one
            $commissionRate = CommissionRate::create([
                'commission_rate' => $request->commission_rate, // Store commission rate  
                'commission_value' => $request->commission_value,
                'makePairs' => $request->makePairs,

            ]);
            return response()->json($commissionRate, 201); // Return created commission rate
        
    }

    // Get a specific commission rate entry by ID
    public function show($id)
    {
        $commissionRate = CommissionRate::find($id);

        if (!$commissionRate) {
            return response()->json(['message' => 'Commission rate not found'], 404);
        }

        return response()->json($commissionRate);
    }

    // Update a specific commission rate entry by ID
    public function update(Request $request, $id)
    {
        // Validate the incoming request
        $request->validate([
            'commission_rate' => 'required|string|min:0|max:100', // Validations for commission rate
            'commission_value' => 'required|numeric|min:0', // Same validation for commission_value as in store
            'makePairs' => 'required|string|min:0|max:100',

        ]);

        // Find the commission rate by ID
        $commissionRate = CommissionRate::find($id);

        if (!$commissionRate) {
            return response()->json(['message' => 'Commission rate not found'], 404);
        }

        // Update the commission rate and value
        $commissionRate->update([
            'commission_rate' => $request->commission_rate, // Update commission rate
            'commission_value' => $request->commission_value, // Update commission value
            'makePairs' => $request->makePairs, // Update commission value


        ]);

        return response()->json($commissionRate); // Return the updated commission rate as JSON
    }

    // Delete a commission rate by ID
    public function destroy($id)
    {
        // Find the commission rate by ID and delete it
        $commissionRate = CommissionRate::find($id);

        if (!$commissionRate) {
            return response()->json(['message' => 'Commission rate not found'], 404);
        }

        $commissionRate->delete();

        return response()->json(null, 204); // Return no content status code (204)
    }
}
