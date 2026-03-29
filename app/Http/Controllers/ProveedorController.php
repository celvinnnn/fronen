<?php
namespace App\Http\Controllers;
use App\Models\Proveedor;
use Illuminate\Http\Request;
use Inertia\Inertia;
class ProveedorController extends Controller {
    public function index() {
        $proveedores = Proveedor::where('estado', true)->get();
        return Inertia::render('Proveedores', ['proveedores' => $proveedores]);
    }
    public function store(Request $request) {
        Proveedor::create($request->all());
        return redirect('/proveedores');
    }
    public function update(Request $request, $id) {
        $proveedor = Proveedor::findOrFail($id);
        $proveedor->update($request->all());
        return redirect('/proveedores');
    }
    public function destroy($id) {
        $proveedor = Proveedor::findOrFail($id);
        $proveedor->estado = false;
        $proveedor->save();
        return redirect('/proveedores');
    }
}