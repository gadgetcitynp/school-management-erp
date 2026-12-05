<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/', fn () => response()->json([
    'name' => 'School Management ERP API',
    'version' => 'v1',
    'status' => 'online',
]));
