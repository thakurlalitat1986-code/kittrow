<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// use App\Http\Controllers\SumsubController;

// Route::get('/create-applicant', [SumsubController::class, 'createApplicant']);
//
use App\Http\Controllers\KycController;

// Route::get('/kyc-verification', function () {
//     return view('kyc_verification');
// })->name('kyc.verification');

// Route::get('/kyc/token', [KycController::class, 'getAccessToken'])->name('kyc.token');

Route::get('/', function () {
    return view('welcome');
});
