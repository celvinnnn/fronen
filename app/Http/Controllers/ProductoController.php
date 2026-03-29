<?php
namespace App\Http\Controllers;
use App\Models\Producto;
use App\Models\Marca;
use App\Models\Proveedor;
use App\Models\Categoria;
use Illuminate\Http\Request;
use Inertia\Inertia;
class ProductoController extends Controller {
    public function index() {
        $productos = Producto::where('estado', true)->get();
        $marcas = Marca::where('estado', true)->get();
        $proveedores = Proveedor::where('estado', true)->get();
        $categorias = Categoria::all();
        return Inertia::render('Productos', compact('productos', 'marcas', 'proveedores', 'categorias'));
    }
    public function store(Request $request) {
        Producto::create($request->all());
        return redirect('/productos');
    }
    public function update(Request $request, $id) {
        $producto = Producto::findOrFail($id);
        $producto->update($request->all());
        return redirect('/productos');
    }
    public function destroy($id) {
        $producto = Producto::findOrFail($id);
        $producto->estado = false;
        $producto->save();
        return redirect('/productos');
    }
}