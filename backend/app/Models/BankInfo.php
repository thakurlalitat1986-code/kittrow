<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BankInfo extends Model
{
    use HasFactory;

    // Define which fields are mass assignable
    protected $fillable = [
        'bank_name',
        'account_number',
        'bic_swift',
        'bank_address',
        'supported_payments',
        'company_name',
        'company_address',
        'reference_field',
        'user_id',
    ];
}
