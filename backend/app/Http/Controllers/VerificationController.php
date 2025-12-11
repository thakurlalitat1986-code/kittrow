<?php

namespace App\Http\Controllers;

use App\Services\SumsubService;
use Illuminate\Http\Request;

class VerificationController extends Controller
{
    protected $sumsubService;

    public function __construct(SumsubService $sumsubService)
    {
        $this->sumsubService = $sumsubService;
    }

    public function createVerificationLink(Request $request)
    {
        $validated = $request->validate([
            'userId' => 'required|string',
            'userEmail' => 'required|email',
        ]);

        try {
            $linkData = $this->sumsubService->createVerificationLink($validated['userId'], $validated['userEmail']);
            return response()->json(['verification_link' => $linkData['link']], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
}
