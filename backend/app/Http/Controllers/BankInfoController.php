<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\BankInfo;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\AdminbankInfo;

class BankInfoController extends Controller
{
    // Return the existing bank information (assuming only one record)
    public function index()
    {
        $bankInfo = AdminbankInfo::where('status', 1)->get(); // Use ->get() to retrieve the results
    
    // Returning the results as a JSON response
    return response()->json($bankInfo);
    //     $bankInfo = BankInfo::join('users', 'users.id', '=', 'bank_infos.user_id')
    // ->where('users.role', '!=', 'user') // Exclude 'user' role
    // ->select('bank_infos.*')
    // ->get();

    //  return response()->json($bankInfo);

    }
    
            public function currencyUsd()
            {
                return AdminbankInfo::where('currency', 'USD')
                                    ->where('status', 1)
                                    ->orderBy('updated_at', 'desc')
                                    ->first();
            }
            
            public function currencyEur()
            {
                return AdminbankInfo::where('currency', 'EUR')
                                    ->where('status', 1)
                                    ->orderBy('updated_at', 'desc')
                                    ->first();
            }
    
    
        public function alluserBanks()
    {
        // Exclude users with the role 'admin'
        $bankInfo = BankInfo::join('users', 'users.id', '=', 'bank_infos.user_id')
            ->where('users.role', '!=', 'admin') // Add this condition to exclude 'admin' users
            ->select('bank_infos.*', 'users.email')
            ->get();
    
        return response()->json($bankInfo);
    }
    public function SingleuserBanks($id) 
{
    // Fetch the bank info for a specific user by ID, excluding admin users
    $bankInfo = BankInfo::join('users', 'users.id', '=', 'bank_infos.user_id')
        ->where('bank_infos.user_id', $id) // Fetch bank info for the specific user
        ->select('bank_infos.*', 'users.email','users.created_at')
        ->first(); // Use first() to get data for a single user
    
    if ($bankInfo) {
        return response()->json($bankInfo);
    } else {
        return response()->json(['message' => 'User not found or no bank info available'], 404);
    }
}


    // Store or update bank information
    public function store(Request $request)
    {
        // Validate the incoming data
        $request->validate([
            'bank_name' => 'required|string',
            'account_number' => 'required|string',
            'bic_swift' => 'required|string',
            'bank_address' => 'required|string',
            'supported_payments' => 'required|string',
            'company_name' => 'required|string',
            'company_address' => 'required|string',
            'reference_field' => 'required|string',
            'user_id' => 'nullable|numeric',
        ]);

        // Check if the bank info with the same user_id already exists
        $bankInfo = BankInfo::where('user_id', $request->user_id)->first();

        if ($bankInfo) {
            // If a record with the same user_id exists, update it
            $bankInfo->update($request->all());
            return response()->json($bankInfo, 200); // Return updated data
        } else {
            // If no record exists with the given user_id, create a new one
            $bankInfo = BankInfo::create($request->all());
            return response()->json($bankInfo, 201); // Return created data
        }
    }

    // Get a specific bank info entry
        public function show($user_id)
    {
        // Find the BankInfo by user_id
        $bankInfo = BankInfo::where('user_id', $user_id)->first();
    
        if (!$bankInfo) {
            return response()->json(['message' => 'Bank info not found'], 404);
        }
    
        return response()->json($bankInfo);
    }


    // Update a specific bank info entry
    public function update(Request $request, $user_id)
    {
        // Validate the incoming data (optional validation fields)
        $request->validate([
            'bank_name' => 'nullable|string',
            'account_number' => 'nullable|string',
            'bic_swift' => 'nullable|string',
            'bank_address' => 'nullable|string',
            'supported_payments' => 'nullable|string',
            'company_name' => 'nullable|string',
            'company_address' => 'nullable|string',
            'reference_field' => 'nullable|string',
        ]);

         $bankInfo = BankInfo::where('user_id', $user_id)->first();

        if (!$bankInfo) {
            return response()->json(['message' => 'Bank info not found'], 404);
        }

        $bankInfo->update($request->all());

        return response()->json($bankInfo);
    }

    // Delete a specific bank info entry
    public function destroy($id)
    {
        $bankInfo = BankInfo::find($id);

        if (!$bankInfo) {
            return response()->json(['message' => 'Bank info not found'], 404);
        }

        $bankInfo->delete();

        return response()->json(['message' => 'Bank info deleted successfully'], 200);
    }
}
