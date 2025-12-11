<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use App\Notifications\ResetPasswordNotification;

class PasswordResetController extends Controller
{
    // Send the reset link email
   public function sendResetLink(Request $request)
{
    $validator = Validator::make($request->all(), [
        'email' => 'required|string|email|exists:users,email',
    ]);

    if ($validator->fails()) {
        return response()->json($validator->errors(), 400);
    }

    // Get the user
    $user = User::where('email', $request->email)->first();
    if (!$user) {
        return response()->json(['message' => 'User not found.'], 404);
    }

    // Generate the reset token
    $token = Password::createToken($user);

    // Define the custom frontend URL for password reset
    $frontendUrl = 'https://sofineer.com/kittrow/reset-password'; // Your frontend URL local host for reset page
    //$frontendUrl = 'https://sofineer.net/kttoapi/reset-password';
    $resetUrl = $frontendUrl . '/' . $token . '?email=' . urlencode($user->email); // Construct the full URL

    // Send the custom reset email notification with the correct URL
    $user->notify(new ResetPasswordNotification($resetUrl));

    return response()->json(['message' => 'A reset link has been sent to your email.'], 200);
}


    // Show the password reset form
    public function showResetForm($token, Request $request)
    {
        return view('reset-password', ['token' => $token, 'email' => $request->email]);
    }

    // Handle the password reset
    // public function resetPassword(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'email' => 'required|email|exists:users,email',
    //         'password' => 'required|min:8|confirmed',
    //         'token' => 'required',
    //     ]);

    //     if ($validator->fails()) {
    //         return back()->withErrors($validator->errors())->withInput();
    //     }

    //     // Check if the token is valid
    //     $passwordReset = DB::table('password_resets')->where([
    //         'email' => $request->email,
    //         'token' => $request->token,
    //     ])->first();

    //     if (!$passwordReset) {
    //         return back()->withErrors(['token' => 'Invalid or expired token.'])->withInput();
    //     }

    //     // Update the user's password
    //     DB::table('users')
    //         ->where('email', $request->email)
    //         ->update(['password' => Hash::make($request->password)]);

    //     // Delete the token
    //     DB::table('password_resets')->where(['email' => $request->email])->delete();

    //     return redirect('/login')->with('status', 'Password reset successfully!');
    // }
    
   public function resetPassword(Request $request)
{
    $validator = Validator::make($request->all(), [
        'email' => 'required|email|exists:users,email',
        'password' => 'required|min:8',  // 'confirmed' will check if password and password_confirmation match
        // 'token' => 'required',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => 'error',
            'message' => $validator->errors()->first(),
        ], 400);
    }

    // Check if the token is valid
    $passwordReset = DB::table('password_resets')->where([
        'email' => $request->email,
        // 'token' => $request->token,
    ])->first();

    if (!$passwordReset) {
        return response()->json([
            'status' => 'error',
            'message' => 'Invalid or expired token.',
        ], 400);
    }

    // Update the user's password
    DB::table('users')
        ->where('email', $request->email)
        ->update(['password' => Hash::make($request->password)]);

    // Delete the token
    DB::table('password_resets')->where(['email' => $request->email])->delete();

    return response()->json([
        'status' => 'success',
        'message' => 'Password reset successfully!',
    ]);
}

    
    
    
    
    
    
    
    
    
    
    
    
    
}