<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CommissionRate extends Model
{
    use HasFactory;

    // The table associated with the model (optional if using the default naming convention)
    protected $table = 'commission_rates';

    // Specify the fields that can be mass-assigned
    protected $fillable = ['commission_rate', 'commission_value', 'makePairs'];
}
