<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategoriasSeeder extends Seeder {
    public function run(): void {
        DB::table('categorias')->insert([
            ['nombre' => 'Electrónica', 'estado' => true],
            ['nombre' => 'Ropa',        'estado' => true],
            ['nombre' => 'Alimentos',   'estado' => true],
        ]);
    }
}