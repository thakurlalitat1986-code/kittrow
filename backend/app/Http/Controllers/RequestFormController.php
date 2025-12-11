<?php
namespace App\Http\Controllers;

use App\Models\RequestForm;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Mail;
use App\Mail\WelcomeEmail;

class RequestFormController extends Controller
{
    public function requestForm(Request $request)
    {
        // Validate incoming data
        $validator = Validator::make($request->all(), [
            'description' => 'required|string|max:255',
            'email' => 'required|string|email|max:255',
            'wallet_id' => 'required|string|max:100',
            'attachment' => 'required|file|mimes:jpg,jpeg,png,pdf|max:5120', // Limit to 5MB
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        // Save the file
        $filePath = null;
        if ($request->hasFile('attachment')) {
            $file = $request->file('attachment');
            $filePath = $file->store('requestFormdata', 'public'); // Save in storage/app/public/uploads
        }

        // Create the request record
        $requestForm = RequestForm::create([
            'email' => $request->input('email'),
            'description' => $request->input('description'),
            'wallet_id' => $request->input('wallet_id'),
            'attachment' => $filePath,
            'status' => 0, // Default status
        ]);

        $to = "genshafto@gmail.com";
        $msg = "Welcome to our platform!";
        $subject = "Request submitted successfully!";
        try {
            //Mail::to($request->email)->send(new WelcomeEmail($msg, $subject));
            Mail::to($to)->send(new WelcomeEmail($msg, $subject));
            return 'Email sent successfully!';
        } catch (\Exception $e) {
            \Log::error("Email failed: " . $e->getMessage());
            return 'Failed to send email.';
        }

        return response()->json([
            'message' => 'Request submitted successfully!',
            'data' => $requestForm,
        ], 201);
    }

    // Get all request form data
    public function getAllRequestsData()
    {
        $requests = RequestForm::all();
        return response()->json([
            'message' => 'Requests fetched successfully!',
            'data' => $requests,
        ]);
    }
    ////delete
    public function deleteRequest($id)
{
    // Find the request form record by ID
    $requestForm = RequestForm::find($id);

    if (!$requestForm) {
        return response()->json(['message' => 'Request not found'], 404);
    }

    // Check and delete the file if it exists
    if ($requestForm->attachment && Storage::disk('public')->exists($requestForm->attachment)) {
        Storage::disk('public')->delete($requestForm->attachment);
    }

    // Delete the database record
    $requestForm->delete();

    return response()->json(['message' => 'Request deleted successfully'], 200);
}
 // Update the status of a request form by ID
public function updateStatus(Request $request, $id)
{
    $validator = Validator::make($request->all(), [
        'status' => 'required|integer|in:0,1', // Ensure status is either 0 or 1
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 400);
    }

    $requestForm = RequestForm::find($id);

    if (!$requestForm) {
        return response()->json(['message' => 'Request not found'], 404);
    }

    $requestForm->status = $request->input('status');
    $requestForm->save();

    return response()->json([
        'message' => 'Status updated successfully!',
        'data' => $requestForm,
    ]);
}


}
