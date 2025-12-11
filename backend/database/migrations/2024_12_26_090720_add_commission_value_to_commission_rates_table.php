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
        Schema::table('commission_rates', function (Blueprint $table) {
            // Add the commission_value column
            $table->decimal('commission_value', 8, 2); // Can store values like 1.5
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('commission_rates', function (Blueprint $table) {
            // Drop the commission_value column if the migration is rolled back
            $table->dropColumn('commission_value');
        });
    }
};
