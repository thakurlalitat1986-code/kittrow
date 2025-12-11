<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Exchange extends Model
{
    use HasFactory;

    // Specify which attributes can be mass-assigned
    protected $fillable = [
        'user_id',        // Add this line
        'email',
        'wallet_address',
        'from_crypto',
        'to_crypto',
        'amount',
        'converted_amount',
    ];

    // Other model methods and properties...
}
