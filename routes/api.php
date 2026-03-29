<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MarcaController;
use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\ProveedorController;

Route::apiResource('marcas',      MarcaController::class)->only(['index','store','update','destroy']);
Route::apiResource('categorias',  CategoriaController::class)->only(['index','store','update','destroy']);
Route::apiResource('proveedores', ProveedorController::class)->only(['index','store','update','destroy']);