<?php

use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\ManController;

Route::get('/cors-test', function () {
      return response()->json(['ok' => true]);
  });

Route::apiResource('posts', PostController::class);
Route::apiResource('men', ManController::class);