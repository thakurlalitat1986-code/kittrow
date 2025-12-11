<?php

namespace App\Http\Controllers;
use App\Services\SumsubService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Auth;
use App\Models\Applicant;


class UserVerificationController extends Controller
{
     protected SumsubService $sumsubService;

    public function __construct(SumsubService $sumsubService)
    {
        $this->sumsubService = $sumsubService;
    }
    
  public function statusofApplicant($userId)
{
    // Check if an applicant already exists with the provided userId
    $existingApplicant = Applicant::where('login_user_id', $userId)->first();

    if (!$existingApplicant) {
        return response()->json([
            'message' => 'Applicant not found.',
            'data' => []
        ], 200);  // Return 404 if no applicant is found
    }

    $applicantId = $existingApplicant->applicantId;
    $applicantInfo = $this->sumsubService->getApplicantStatus($applicantId);
    
    // Prepare an array to hold the formatted results
    $formattedResults = [];

    foreach ($applicantInfo as $key => $value) {
        // Check if the 'reviewResult' is available and the answer key exists
        $reviewAnswer = isset($value['reviewResult']['reviewAnswer']) ? $value['reviewResult']['reviewAnswer'] : 'Not available';
        
        // Check if country and idDocType are available (only for IDENTITY step)
        $country = $key === 'IDENTITY' && isset($value['country']) ? $value['country'] : 'Not available';
        $idDocType = $key === 'IDENTITY' && isset($value['idDocType']) ? $value['idDocType'] : 'Not available';
        
        // Push the formatted result to the array
        $formattedResults[] = [
            'step' => $key,
            'reviewResult' => $reviewAnswer,
            'country' => $country,
            'idDocType' => $idDocType
        ];
    }

    // Return the response as JSON with message
    return response()->json([
        'message' => 'Verification status!',
        'data' => $formattedResults,
    ], 200); // HTTP Status Code 200: OK
}



    

}
