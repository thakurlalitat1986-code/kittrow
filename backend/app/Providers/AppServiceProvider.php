<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Services\SumsubService;


class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
      public function register()
    {
        $this->app->singleton(SumsubService::class, function ($app) {
            return new SumsubService();
        });
    }
    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}
