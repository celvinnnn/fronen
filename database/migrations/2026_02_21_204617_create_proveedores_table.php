<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('proveedores', function (Blueprint $table) {
            $table->increments('id');
            $table->string('nombre')->notNull();
            $table->string('telefono')->nullable();
            $table->boolean('estado')->default(true);
        });
    }

    public function down(): void {
        Schema::dropIfExists('proveedores');
    }
};