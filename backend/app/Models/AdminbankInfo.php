<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AdminbankInfo extends Model
{
    use HasFactory;
 protected $table = 'adminbank_info';
    protected $fillable = [
        'bank_name',
        'account_number',
        'bic_swift',
        'bank_address',
        'supported_payments',
        'company_name',
        'company_address',
        'reference_field',
        'status',
        'currency'
    ];

   
}
