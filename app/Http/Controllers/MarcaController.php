<?php
namespace App\Http\Controllers;
use App\Models\Marca;
use Illuminate\Http\Request;
use Inertia\Inertia;
class MarcaController extends Controller {
    public function index() {
        $marcas = Marca::where('estado', true)->get();
        return Inertia::render('Marcas', ['marcas' => $marcas]);
    }
    public function store(Request $request) {
        Marca::create($request->all());
        return redirect('/marcas');
    }
    public function update(Request $request, $id) {
        $marca = Marca::findOrFail($id);
        $marca->update($request->all());
        return redirect('/marcas');
    }
    public function destroy($id) {
        $marca = Marca::findOrFail($id);
        $marca->estado = false;
        $marca->save();
        return redirect('/marcas');
    }
}