import { useState } from "react";
import { router } from "@inertiajs/react";

export default function Productos({ productos, marcas, proveedores }) {
    const [form, setForm] = useState({ nombre: "", descripcion: "", precio: "", marca_id: "", proveedor_id: "" });
    const [editId, setEditId] = useState(null);
    const [editForm, setEditForm] = useState({});

    const agregar = () => {
        router.post("/productos", {
            ...form,
            marca_id: parseInt(form.marca_id),
            proveedor_id: parseInt(form.proveedor_id),
        });
        setForm({ nombre: "", descripcion: "", precio: "", marca_id: "", proveedor_id: "" });
    };

    const actualizar = (id) => {
        router.put(`/productos/${id}`, {
            ...editForm,
            marca_id: parseInt(editForm.marca_id),
            proveedor_id: parseInt(editForm.proveedor_id),
        });
        setEditId(null);
    };

    const eliminar = (id) => {
        if (confirm("¿Eliminar producto?")) {
            router.delete(`/productos/${id}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Productos</h1>

            <h2>Agregar Producto</h2>
            <input type="text" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre" />
            <input type="text" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción" />
            <input type="number" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} placeholder="Precio" />
            <select value={form.marca_id} onChange={(e) => setForm({ ...form, marca_id: e.target.value })}>
                <option value="">-- Marca --</option>
                {marcas.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
            </select>
            <select value={form.proveedor_id} onChange={(e) => setForm({ ...form, proveedor_id: e.target.value })}>
                <option value="">-- Proveedor --</option>
                {proveedores.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
            </select>
            <button onClick={agregar}>Agregar</button>

            <h2>Listado</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Precio</th>
                        <th>Marca</th>
                        <th>Proveedor</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((producto) => (
                        <tr key={producto.id}>
                            <td>{producto.id}</td>
                            <td>{editId === producto.id ? <input type="text" value={editForm.nombre} onChange={(e) => setEditForm({ ...editForm, nombre: e.target.value })} /> : producto.nombre}</td>
                            <td>{editId === producto.id ? <input type="text" value={editForm.descripcion} onChange={(e) => setEditForm({ ...editForm, descripcion: e.target.value })} /> : producto.descripcion}</td>
                            <td>{editId === producto.id ? <input type="number" value={editForm.precio} onChange={(e) => setEditForm({ ...editForm, precio: e.target.value })} /> : producto.precio}</td>
                            <td>
                                {editId === producto.id ? (
                                    <select value={editForm.marca_id} onChange={(e) => setEditForm({ ...editForm, marca_id: e.target.value })}>
                                        {marcas.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
                                    </select>
                                ) : marcas.find(m => m.id === producto.marca_id)?.nombre}
                            </td>
                            <td>
                                {editId === producto.id ? (
                                    <select value={editForm.proveedor_id} onChange={(e) => setEditForm({ ...editForm, proveedor_id: e.target.value })}>
                                        {proveedores.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                                    </select>
                                ) : proveedores.find(p => p.id === producto.proveedor_id)?.nombre}
                            </td>
                            <td>
                                {editId === producto.id ? (
                                    <>
                                        <button onClick={() => actualizar(producto.id)}>Guardar</button>
                                        <button onClick={() => setEditId(null)}>Cancelar</button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => { setEditId(producto.id); setEditForm({ ...producto }); }}>Editar</button>
                                        <button onClick={() => eliminar(producto.id)}>Eliminar</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}