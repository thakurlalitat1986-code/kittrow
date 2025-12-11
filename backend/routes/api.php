<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PasswordResetController;
use App\Http\Controllers\CryptoController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\ExchangeController;
use App\Http\Controllers\RequestFormController;
use App\Http\Controllers\CryptobuySellTransactionController;
use App\Http\Controllers\CoinMarketCapController;
use App\Http\Controllers\BankInfoController;
use App\Http\Controllers\CommissionRateController;

use App\Http\Controllers\UserVerificationController;
use App\Http\Controllers\ApiStatusController;
use App\Http\Controllers\AdminbankInfoController;


///adminbank
Route::post('/adminbank-info', [AdminbankInfoController::class, 'store']);
Route::get('/adminbank-info', [AdminbankInfoController::class, 'index']);
Route::get('/adminbank-Usdcurrency', [AdminbankInfoController::class, 'usdCurrency']);
Route::get('/adminbank-Eurocurrency', [AdminbankInfoController::class, 'euroCurrency']);
Route::put('/adminbank-info/{id}', [AdminbankInfoController::class, 'update']); // Update existing bank info by ID




  
// routes/api.php


Route::get('/user-applicant', [UserVerificationController::class, 'getLoggedUserApplicant']);

Route::get('/status-applicant/{userId}', [UserVerificationController::class, 'statusofApplicant']);


//Route::middleware('auth:sanctum')->get('/logedid', [UserVerificationController::class, 'getlogeduserdata']);

use App\Http\Controllers\SumsubController;

Route::get('/create-applicant', [SumsubController::class, 'createApplicant']);
Route::post('/update-applicant-status', [SumsubController::class, 'updateApplicantStatus']);
Route::get('/current-applicant-status', [ApiStatusController::class, 'getApplicantStatus']);
Route::get('/cr-user', [SumsubController::class, 'getUserdata']);




use App\Http\Controllers\CryptoConverterController;

Route::get('/crypto-currencies', [CryptoConverterController::class, 'getCryptoListings']);
Route::get('/fiat-currencies', [CryptoConverterController::class, 'getFiatCurrencies']);
Route::post('/convert-crypto-to-fiat', [CryptoConverterController::class, 'convertCryptoToFiat']);
Route::post('/convert-fiat-to-crypto', [CryptoConverterController::class, 'convertFiatToCrypto']);

///buysell api


///request Forms
Route::post('RequestForm', [RequestFormController::class, 'requestForm']);
Route::get('AllRequestsForm', [RequestFormController::class, 'getAllRequestsData']);
Route::post('/StatusReqUpdate/{id}/status', [RequestFormController::class, 'updateStatus']);
Route::delete('/delrequestForm/{id}', [RequestFormController::class, 'deleteRequest']);


///rates api
Route::get('commission-rates', [CommissionRateController::class, 'index']);  // Get all commission rates
Route::post('commission-rates', [CommissionRateController::class, 'store']);  // Create a new commission rate
Route::put('update-commission-rates/{id}', [CommissionRateController::class, 'update']);  // Update a commission rate by ID
Route::delete('delete-commission-rates/{id}', [CommissionRateController::class, 'destroy']);  // Delete a commission rate by ID





// use App\Http\Controllers\KycController;
// Route::get('/kyc/token', [KycController::class, 'getAccessToken'])->name('kyc.token');


Route::get('csrf-token', function () {
    return response()->json(['csrfToken' => csrf_token()]);
}); 


//cripto buy sell
Route::get('/cryptos', [CoinMarketCapController::class, 'getCryptoListings']);
Route::get('/fiats', [CoinMarketCapController::class, 'getFiatCurrencies']);
Route::post('/convert', [CoinMarketCapController::class, 'convertCryptoToFiat']);
Route::post('/convertfiat', [CoinMarketCapController::class, 'convertFiatToCrypto']);





// Define the API route
Route::get('/cryptocurrencies', [CryptoController::class, 'index']);

Route::post('/get-exchanges', [ExchangeController::class, 'getExchanges']);

// API routes
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('admin/userlist', [AdminDashboardController::class, 'index']);
    Route::get('admin/all-exchanges', [AdminDashboardController::class, 'allExchangeRecord']);

    Route::put('admin/userlist/{id}', [AdminDashboardController::class, 'update']); // Update user
    Route::delete('admin/userlist/{id}', [AdminDashboardController::class, 'destroy']); // Delete user
});


// bankinformaion api
Route::prefix('bank-info')->group(function () { 
    Route::get('/', [BankInfoController::class, 'index']);  
     Route::get('USD-currency', [BankInfoController::class, 'currencyUsd']);
      Route::get('EUR-currency', [BankInfoController::class, 'currencyEur']);
    Route::get('userSBanks', [BankInfoController::class, 'alluserBanks']);
    Route::get('showDetail/{id}', [BankInfoController::class, 'SingleuserBanks']); 
    Route::post('/', [BankInfoController::class, 'store']);  
    Route::get('show/{user_id}', [BankInfoController::class, 'show']);  
    Route::put('{user_id}', [BankInfoController::class, 'update']);  
    Route::delete('{id}', [BankInfoController::class, 'destroy']);  
});




Route::middleware('auth:sanctum')->get('getAllTransactions', [CryptobuySellTransactionController::class, 'getAllTransactions']);
Route::middleware('auth:sanctum')->get('transactionsbyid', [CryptobuySellTransactionController::class, 'getUserTransactions']);
Route::post('/StatusTransUpdate/{id}/status', [CryptobuySellTransactionController::class, 'transactionStatus']);
Route::delete('/deleteTransaction/{id}', [CryptobuySellTransactionController::class, 'deleteTransaction']);

Route::middleware('auth:sanctum')->post('upload-payment-prof', [CryptobuySellTransactionController::class, 'transictionProf']);





Route::middleware('auth:sanctum')->post('/buyselldata', [CryptobuySellTransactionController::class, 'buysellstore']);

///ExchangeController
Route::middleware('auth:sanctum')->get('/exchange', [ExchangeController::class, 'index']);

Route::middleware('auth:sanctum')->post('/exchange', [ExchangeController::class, 'store']);


Route::get('/reset-password/{token}', [PasswordResetController::class, 'showResetForm']);
Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
Route::post('password/forgot', [PasswordResetController::class, 'sendResetLink']);
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->post('logout', [AuthController::class, 'logout']);
Route::middleware('auth:sanctum')->post('/update-password', [AuthController::class, 'updatePassword']);
Route::middleware('auth:sanctum')->post('/update-email', [AuthController::class, 'updateEmail']);




