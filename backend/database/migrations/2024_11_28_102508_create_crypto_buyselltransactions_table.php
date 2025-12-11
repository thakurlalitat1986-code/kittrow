<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCryptoBuySellTransactionsTable extends Migration
{
    public function up()
    {
        Schema::create('crypto_buyselltransactions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->enum('transaction_type', ['buy', 'sell']);
            $table->string('criptoname');
            $table->string('currencyname');
            $table->decimal('crypto_amount', 16, 8);
            $table->string('converted_amount');
            $table->string('wallet_address');
            $table->unsignedTinyInteger('status')->default(0); // Add status column with default value
            $table->timestamps();

            // Foreign key constraint
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('crypto_buyselltransactions');
    }
}
