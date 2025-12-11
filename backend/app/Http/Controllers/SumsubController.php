<?php

namespace App\Http\Controllers;

use App\Services\SumsubService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Applicant;
  use Illuminate\Support\Facades\Http;
use Illuminate\Http\Response;
use Session;
use Cookie;

class SumsubController extends Controller
{
    protected SumsubService $sumsubService;

    public function __construct(SumsubService $sumsubService)  
    {
        $this->sumsubService = $sumsubService;
    }

  public function createApplicant()
{ 
    session_start();
    $userId = $_SESSION['login_user_id2'];
    
    // Check if an applicant already exists with the provided userId
    $existingApplicant = Applicant::where('login_user_id', $userId)->first();

    if ($existingApplicant) {
        // If an existing applicant is found, use the existing data
        $externalUserId = $existingApplicant->external_user_id;
        $applicantId = $existingApplicant->applicantId;
         $levelName = 'basic-kyc-level';  // Ensure this is correct
    } else {
        // If no applicant is found, generate a unique external user ID
        $externalUserId = uniqid();  // Generate a unique external user ID
        $levelName = 'basic-kyc-level';  // Ensure this is correct
        $status = 'pending';  // Default status

        // Create a new applicant via Sumsub service
        $applicantId = $this->sumsubService->createApplicant($externalUserId, $levelName);
        
        // Store the new applicant in DB with default status 'pending'
        $this->storeApplicant($applicantId, $status, $externalUserId, $userId);
    }

    // Add Document (ensure file path is correct)
    $imageId = $this->sumsubService->addDocument(
        $applicantId,
        storage_path('app/public/sumsub-logo.png'), // Path to your document
        ['idDocType' => 'PASSPORT', 'country' => 'GBR']
    );

    // Get Access Token
    $accessTokenInfo = $this->sumsubService->getAccessToken($externalUserId, $levelName);
    $accessToken = $accessTokenInfo['token']; // Extract the token

    // Return access token and applicantId
    return response()->json([
        'accessToken' => $accessToken,
        'applicantId' => $applicantId
    ]);
}


    // Store applicant in the database
    public function storeApplicant($applicantId, $status, $externalUserId, $userId)
    {
     
            // If no applicant found, create a new record
            Applicant::create([
                'external_user_id' => $externalUserId,
                'applicantId' => $applicantId,
                'status' => $status, // Status is set as 'pending'
                'login_user_id' => $userId, // Store Sumsub applicant ID
            ]);
        
    }

    // Update applicant status after verification
    public function updateApplicantStatus(Request $request)
    {
         session_start();
        $userId =  $_SESSION['login_user_id2'];
        $applicantId = $request->input('applicantId');
        $status = $request->input('status'); // Status passed from the frontend (e.g., 'Completed')

        // Find applicant by the provided applicantId
        $applicant = Applicant::where('external_user_id', $applicantId)->first();

        if ($applicant) {
            // Update the status in the database
            $applicant->update([
                'status' => $status,
            ]);
            return response()->json(['message' => 'Status updated successfully'], 200);
        } else {
            return response()->json(['message' => 'Applicant not found'], 404);
        }
    }
    
    ////resopnse status 
public function getUserdata()
{
    session_start();
    $userId = $_SESSION['login_user_id2'];
    $existingApplicant = Applicant::where('login_user_id', $userId)->first();

    if ($existingApplicant) {
        // If an existing applicant is found, get their applicantId
        $applicantId = $existingApplicant->applicantId;

        // Make the GET request to the Sumsub API to fetch the status
        $url = "https://api.sumsub.com/resources/applicants/$applicantId/status";
        $headers = [
            'X-App-Token: sbx:3ODv0yA4jp2U3pUPAgv36M6e.JGyb9v0m5N60ZC5Xr4CpmcWJOatRiQwq'
        ];

        // Initialize cURL session
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

        // Execute the cURL request and get the response
        $response = curl_exec($ch);

        // Check if cURL executed successfully
        if (curl_errno($ch)) {
            echo 'Error:' . curl_error($ch);
        }

        // Close the cURL session
        curl_close($ch);

        // Display the full response
        echo "<pre>";
        echo "API Response: " . $response;
        echo "</pre>";
    } else {
        echo "Applicant not found.";
    }
}


  
  
  
}

