<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use App\Http\Requests\CategoriaRequest;

class CategoriaController extends Controller {

    public function index() {
        return response()->json(Categoria::all(), 200);
    }

    public function store(CategoriaRequest $request) {
        $categoria = Categoria::create($request->validated());
        return response()->json($categoria, 201);
    }

    public function update(CategoriaRequest $request, $id) {
        $categoria = Categoria::findOrFail($id);
        $categoria->update($request->validated());
        return response()->json($categoria, 200);
    }

    public function destroy($id) {
        $categoria = Categoria::findOrFail($id);
        $categoria->delete();
        return response()->json(['message' => 'Categoría eliminada'], 200);
    }
}