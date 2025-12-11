<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBankInfosTable extends Migration
{
    public function up()
    {
        Schema::create('bank_infos', function (Blueprint $table) {
            $table->id();  // Auto-incrementing ID for each record
            $table->string('bank_name');  // Bank Name
            $table->string('account_number');  // Bank Account Number
            $table->string('bic_swift');  // BIC/Swift
            $table->string('bank_address');  // Bank Address
            $table->string('supported_payments');  // Supported Payments
            $table->string('company_name');  // Company Name
            $table->string('company_address');  // Company Address
            $table->string('reference_field');  // Reference Field
            $table->timestamps();  // Created at & Updated at timestamps
        });
    }

    public function down()
    {
        Schema::dropIfExists('bank_infos');
    }
}

