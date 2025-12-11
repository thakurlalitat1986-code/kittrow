<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CryptoBuySellTransaction;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Mail;
use App\Mail\PaymentProofEmail;

class CryptobuySellTransactionController extends Controller
{
   public function buysellstore(Request $request)
{
    // Validate the incoming data
    $validated = $request->validate([
        'transactionType' => 'required|string|in:buy,sell',
        'cryptoName' => 'required|string', 
        'currencyName' => 'required|string', 
        'cryptoAmount' => 'required|numeric|min:0',
        'convertedAmount' => 'required|string',
        'walletAddress' => 'required|string', 
    ]);

    try {
        // Get the authenticated user's ID
        $userId = auth()->id();
         $user = User::find($userId);
        $userEmail = $user ? $user->email : null;
        // Check if the user is authenticated
        if (!$userId) {
            return response()->json([
                'message' => 'User not authenticated.',
            ], 401);
        }

        // Create a new transaction
        $transaction = CryptoBuySellTransaction::create([
            'user_id' => $userId,
            'transaction_type' => $validated['transactionType'],
            'criptoname' => $validated['cryptoName'], // Update this as well
            'currencyname' => $validated['currencyName'], // Update this as well
            'crypto_amount' => $validated['cryptoAmount'],
            'converted_amount' => $validated['convertedAmount'],
            'wallet_address' => $validated['walletAddress'],
            'status' => 0, // Default status
        ]);

        return response()->json([
            'message' => 'Transaction saved successfully!',
            'transactionId' => $transaction->id,  // Send the transaction ID
            'userEmail' => $userEmail,  // You can still send the email if needed
            'transaction' => $transaction,
            'transaction_type' => $transaction->transaction_type, // Send the transaction type
            'criptoname' => $transaction->criptoname, // Send the crypto name
            'currencyname' => $transaction->currencyname, // Send the currency name
            'crypto_amount' => $transaction->crypto_amount, // Send the crypto amount
            'converted_amount' => $transaction->converted_amount, // Send the converted amount
            'wallet_address' => $transaction->wallet_address, // Send the wallet address
        ], 201);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Failed to save transaction.',
            'error' => $e->getMessage(),
        ], 500);
    }
}


public function getAllTransactions()
{
    try {
        // Join the users table to get user email along with the transactions
        $transactions = CryptoBuySellTransaction::join('users', 'users.id', '=', 'crypto_buyselltransactions.user_id')
            ->select('crypto_buyselltransactions.*', 'users.email')
            ->get();

        // Check if there are transactions
        if ($transactions->isEmpty()) {
            return response()->json([
                'message' => 'No transactions found.',
            ], 404);
        }

        return response()->json([
            'message' => 'Transactions retrieved successfully!',
            'transactions' => $transactions,
        ], 200);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Failed to retrieve transactions.',
            'error' => $e->getMessage(),
        ], 500);
    }
}

public function transactionStatus(Request $request, $id)
{
    // Validate the incoming request
    $validator = Validator::make($request->all(), [
        'status' => 'required|integer|in:0,1,2,3', // Ensure status is 0, 1, 2, or 3
        'email' => 'required|email|string', // Ensure email is valid
    ]);

    // If validation fails, return an error response
    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 400);
    }

    // Find the transaction by its ID
    $transaction = CryptoBuySellTransaction::find($id);

    // If the transaction is not found, return a not found response
    if (!$transaction) {
        return response()->json(['message' => 'Transaction not found'], 404);
    }

    // Update the transaction status
    $transaction->status = $request->input('status');
    $transaction->save();

    // Get the status and email from the request
    $getStatus = $request->input('status');
    $useEmail = $request->input('email');

    // Map the numeric status to a string
    switch ($getStatus) {
        case 0:
            $status = 'Pending';
            break;
        case 1:
            $status = 'Completed';
            break;
        case 2:
            $status = 'Reviewing';
            break;
        case 3:
            $status = 'Rejected';
            break;
        default:
            $status = 'Unknown';
    }

    // Prepare the email content
    $msg = "The payment proof status has been updated for transaction ID: " . $id . ". Current Status: " . $status;
    $subject = "Payment Proof Status";
    $transactionID = $id;

    // Try sending the email
    try {
        Mail::to($useEmail)->send(new PaymentProofEmail($msg, $subject, $transactionID));
    } catch (\Exception $e) {
        \Log::error("Email failed: " . $e->getMessage());
        return response()->json(['message' => 'Failed to send email.'], 500);
    }

    // Return a success response with the updated transaction
    return response()->json([
        'message' => 'Status updated successfully!',
        'data' => $transaction, // Return the updated transaction
    ]);
}


///delete transictio
public function deleteTransaction($id)
{
    // Find the transaction by ID
    $transaction = CryptoBuySellTransaction::find($id);

    // If transaction not found, return a 404 response
    if (!$transaction) {
        return response()->json(['message' => 'Transaction not found'], 404);
    }

    // Delete the transaction
    $transaction->delete();

    // Return a success response
    return response()->json(['message' => 'Transaction deleted successfully']);
}



///get data byloged user
public function getUserTransactions()
{
    try {
        // Get the ID of the logged-in user
        $userId = auth()->id();  // or auth()->user()->id

        // Join the users table to get user email along with the transactions and filter by the logged-in user ID
        $transactions = CryptoBuySellTransaction::join('users', 'users.id', '=', 'crypto_buyselltransactions.user_id')
            ->select('crypto_buyselltransactions.*', 'users.email')
            ->where('crypto_buyselltransactions.user_id', $userId)  // Filter by logged-in user ID
            ->get();

        // Check if there are transactions
        if ($transactions->isEmpty()) {
            return response()->json([
                'message' => 'No transactions found for the logged-in user.',
            ], 404);
        }

        return response()->json([
            'message' => 'Transactions retrieved successfully!',
            'transactions' => $transactions,
        ], 200);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Failed to retrieve transactions.',
            'error' => $e->getMessage(),
        ], 500);
    }
}




//// upload transiction prof 
public function transictionProf(Request $request)
{
    // Validate incoming data
    $validator = Validator::make($request->all(), [
        'payment_prof' => 'required|file|mimes:jpg,jpeg,png,pdf|max:5120', // File validation
        'id' => 'required', // Transaction ID
        'email' => 'required|string', 

    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 400);
    }

    // Find the transaction by ID
    $transaction = CryptoBuySellTransaction::find($request->id);
    if (!$transaction) {
        return response()->json(['message' => 'Transaction not found'], 404);
    }

    // Save the file (payment proof) if provided
    $file = $request->file('payment_prof'); // Use consistent field name
    $filePath = $file->store('transictionProfdata', 'public'); // Save the file in the public storage

    // Update only the payment_prof and status fields
    $transaction->payment_prof = $filePath;
    $transaction->status = 2; // Set status to '2' (Completed)

    // Save the updated transaction
    $transaction->save();
    
      $adminEmail = env('ADMIN_EMAIL'); // Should be raoamit558@gmail.com
      $msg = "A new payment proof has been uploaded for transaction ID: " . $request->id;
      $subject = "New Payment Proof Uploaded";
      $transictionID = $request->id;
  
        try {
            Mail::to($adminEmail)->send(new PaymentProofEmail($msg, $subject, $transictionID));
            return 'Email sent successfully!';
        } catch (\Exception $e) {
            \Log::error("Email failed: " . $e->getMessage());
            return 'Failed to send email.';
        }
    
    

    return response()->json([
        'message' => 'Transaction updated successfully!',
        'data' => $transaction,
    ], 200);
}









}
