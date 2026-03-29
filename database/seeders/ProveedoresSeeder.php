<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProveedoresSeeder extends Seeder {
    public function run(): void {
        DB::table('proveedores')->insert([
            ['nombre' => 'Proveedor A', 'telefono' => '7000-0001', 'estado' => true],
            ['nombre' => 'Proveedor B', 'telefono' => '7000-0002', 'estado' => true],
            ['nombre' => 'Proveedor C', 'telefono' => '7000-0003', 'estado' => true],
        ]);
    }
}