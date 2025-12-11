<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use App\Mail\WelcomeEmail; // Import the Mailable class

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $user = User::create([
            'name' => 'userName',
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'user', // Set default role to 'user'
        ]);

        $msg = "Welcome to our platform!";
        $subject = "Kittrow Registration";

        try {
            Mail::to($request->email)->send(new WelcomeEmail($msg, $subject));
        } catch (\Exception $e) {
            \Log::error("Email failed: " . $e->getMessage());
            return response()->json(['message' => 'Failed to send email.'], 500);
        }

        return response()->json(['message' => 'User registered successfully', 'user' => $user], 201);
    }

    public function login(Request $request)
    {
        $credentials = $request->only('email', 'password');

        if (!auth()->attempt($credentials)) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $user = auth()->user();
        $token = $user->createToken('token_name')->plainTextToken;
         Auth::attempt(['email' => $request->email, 'password' => $request->password]);
               $userId = Auth::id();
         session_start();
         $_SESSION['login_user_id2'] =  $userId;
        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
            ],
        ]);
    }
//         public function login(Request $request)
//         {
//             $credentials = $request->only('email', 'password');
        
//             // Find the user by email
            
//                 Auth::attempt(['email' => $request->email, 'password' => $request->password]);
//                 $userId = Auth::id();
// $user = Auth::User();
//             // Check if user exists and the password is correct
//             if (!$user || !Hash::check($credentials['password'], $user->password)) {
//                 return response()->json(['message' => 'Unauthorized'], 401);
//             }
   
//             // Generate a token for the user
//             $token = $user->createToken('token_name')->plainTextToken;
            
//             session_start();
//             $_SESSION['login_user_id2'] =  $userId;

//             return response()->json([
//                 'token' => $token,
//                 'user' => [
//                     'id' => $user->id,
//                     'name' => $user->name,
//                     'email' => $user->email,
//                     'role' => $user->role,
//                 ],
//             ]);
            
           
//         }

    public function logout(Request $request)
    {
        auth()->user()->tokens()->delete();
        return response()->json(['message' => 'Successfully logged out']);
    }

    public function updatePassword(Request $request)
    {
        $request->validate([
            'current_password' => 'required',
            'new_password' => 'required|min:8|confirmed',
        ]);

        $user = Auth::user();

        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json(['error' => 'Current password is incorrect.'], 403);
        }

        $user->password = Hash::make($request->new_password);
        $user->save();

        return response()->json(['message' => 'Password updated successfully.']);
    }
    
     ////email update
       public function updateEmail(Request $request)
        {
            // Validate the email
            $request->validate([
                'new_email' => 'required|string|email|max:255|unique:users,email',  // Ensure the new email is unique
            ]);
        
            // Get the authenticated user
            $user = Auth::user();
        
        
            // Update the user's email
            $user->email = $request->new_email;
            $user->save();
        
            return response()->json(['message' => 'Email updated successfully.']);
        }

    
    
    

    public function assignRole(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'role' => 'required|string|in:user,admin',
        ]);

        $admin = Auth::user();

        if ($admin->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $user = User::find($request->user_id);
        $user->role = $request->role;
        $user->save();

        return response()->json(['message' => 'Role assigned successfully.', 'user' => $user]);
    }
}
