<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Applicant extends Model
{
    use HasFactory;
     protected $fillable = [
        'login_user_id', 
        'external_user_id',
        'applicantId',
        'status',
    ];
}
