<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Producto extends Model {
    public $timestamps = false;
    protected $table = 'productos';
    protected $fillable = ['nombre', 'descripcion', 'precio', 'categoria_id', 'marca_id', 'proveedor_id', 'estado'];
}