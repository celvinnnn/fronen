<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void {
        Schema::create('productos', function (Blueprint $table) {
            $table->increments('id');
            $table->string('nombre')->notNull();
            $table->text('descripcion')->nullable();
            $table->decimal('precio', 10, 2)->notNull();
            $table->unsignedInteger('categoria_id')->nullable();
            $table->unsignedInteger('marca_id')->notNull();
            $table->unsignedInteger('proveedor_id')->notNull();
            $table->boolean('estado')->default(true);  
            $table->timestamp('created_at')->useCurrent();
            $table->foreign('categoria_id')->references('id')->on('categorias');
            $table->foreign('marca_id')->references('id')->on('marcas');
            $table->foreign('proveedor_id')->references('id')->on('proveedores');
        });
    }
    public function down(): void {
        Schema::dropIfExists('productos');
    }
};