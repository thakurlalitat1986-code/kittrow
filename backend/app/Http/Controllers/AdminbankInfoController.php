<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AdminbankInfo;

class AdminbankInfoController extends Controller
{
   // Get all bank information
    public function index()
    {
        return AdminbankInfo::all();
    }
    public function usdCurrency()
    {
         return AdminbankInfo::where('currency', 'USD')->get();
    }
    public function euroCurrency()
    {
        return AdminbankInfo::where('currency', 'EUR')->get();
    }

    // Create a new bank information entry
    public function store(Request $request)
    {
        
        $request->validate([
            'bank_name' => 'required|string|max:255',
            'account_number' => 'required|string|max:255',
            'bic_swift' => 'required|string|max:255',
            'bank_address' => 'required|string',
            'supported_payments' => 'required|string',
            'company_name' => 'required|string|max:255',
            'company_address' => 'required|string',
            'reference_field' => 'nullable|string|max:255',
            'status' => 'nullable|numeric|max:255',
            'currency' => 'nullable|string',
        ]);

        $adminbankInfo = AdminbankInfo::create($request->all());

        return response()->json($adminbankInfo, 201);
    }
    
     // Update an existing bank info by ID
    public function update(Request $request, $id)
    {
        $request->validate([
            'bank_name' => 'required|string|max:255',
            'account_number' => 'required|string|max:255',
            'bic_swift' => 'required|string|max:255',
            'bank_address' => 'required|string',
            'supported_payments' => 'required|string',
            'company_name' => 'required|string|max:255',
            'company_address' => 'required|string',
            'reference_field' => 'nullable|string|max:255',
            'status' => 'nullable|numeric|max:255',
            'currency' => 'nullable|string',
        ]);

        $adminbankInfo = AdminbankInfo::find($id);

        if (!$adminbankInfo) {
            return response()->json(['message' => 'Bank info not found'], 404);
        }

        $adminbankInfo->update($request->all());

        return response()->json($adminbankInfo);
    }

    // Show specific bank information by ID
    public function show($id)
    {
        $adminbankInfo = AdminbankInfo::findOrFail($id);

        return response()->json($adminbankInfo);
    }

   

    // Delete specific bank information
    public function destroy($id)
    {
        $adminbankInfo = AdminbankInfo::findOrFail($id);
        $adminbankInfo->delete();

        return response()->json(null, 204);
    }
}
