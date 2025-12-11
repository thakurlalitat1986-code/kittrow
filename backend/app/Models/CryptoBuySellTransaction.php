<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CryptoBuySellTransaction extends Model
{
    use HasFactory;

    protected $table = 'crypto_buyselltransactions'; // Explicitly define the table name

    protected $fillable = [
        'user_id', 'transaction_type', 'criptoname', 'currencyname', 'crypto_amount', 'converted_amount', 'wallet_address', 'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
