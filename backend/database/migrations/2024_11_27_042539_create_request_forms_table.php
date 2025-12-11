<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
         Schema::create('request_forms', function (Blueprint $table) {
            $table->id();
            $table->string('email');
            $table->string('description');
            $table->string('wallet_id');
            $table->string('attachment')->nullable();
            $table->unsignedTinyInteger('status')->default(0); // Add status column with default value
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('request_forms');
    }
};
