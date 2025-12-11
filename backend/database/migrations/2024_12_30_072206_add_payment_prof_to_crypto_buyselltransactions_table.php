<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddPaymentProfToCryptoBuySellTransactionsTable extends Migration
{
    public function up()
    {
        Schema::table('crypto_buyselltransactions', function (Blueprint $table) {
            $table->string('payment_prof')->nullable(); // Add nullable payment_prof column
        });
    }

    public function down()
    {
        Schema::table('crypto_buyselltransactions', function (Blueprint $table) {
            $table->dropColumn('payment_prof'); // Drop the payment_prof column if the migration is rolled back
        });
    }
}
