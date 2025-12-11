<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Exchange;

// Make sure to include the User model


class AdminDashboardController extends Controller
{
    public function index(Request $request)
    {
          // Fetch all users from the database
              $users = User::where('role', 'user')->get();

       // $users = User::all();

        // Return the users as a JSON response
        return response()->json($users);
    }
    
    public function update(Request $request, $id)
{
    $request->validate([
        // 'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users,email,' . $id,
    ]);

    $user = User::findOrFail($id);
    $user->update($request->only('name', 'email'));

    return response()->json($user);
}

public function destroy($id)
{
    $user = User::findOrFail($id);
    $user->delete();

    return response()->json(['message' => 'User deleted successfully']);
}

    ///exchage lists
     public function allExchangeRecord()
    {
        // Retrieve all exchanges
        $exchanges = Exchange::all();

        return response()->json(['data' => $exchanges], 200);
    }
    
}
