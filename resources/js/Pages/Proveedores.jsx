import { useState } from "react";
import { router } from "@inertiajs/react";

export default function Proveedores({ proveedores }) {
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [editId, setEditId] = useState(null);
    const [editNombre, setEditNombre] = useState("");
    const [editTelefono, setEditTelefono] = useState("");

    const agregar = () => {
        router.post("/proveedores", { nombre, telefono });
        setNombre("");
        setTelefono("");
    };

    const actualizar = (id) => {
        router.put(`/proveedores/${id}`, { nombre: editNombre, telefono: editTelefono });
        setEditId(null);
    };

    const eliminar = (id) => {
        if (confirm("¿Eliminar proveedor?")) {
            router.delete(`/proveedores/${id}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Proveedores</h1>

            <h2>Agregar Proveedor</h2>
            <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre"
            />
            <input
                type="text"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Teléfono"
            />
            <button onClick={agregar}>Agregar</button>

            <h2>Listado</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {proveedores.map((proveedor) => (
                        <tr key={proveedor.id}>
                            <td>{proveedor.id}</td>
                            <td>
                                {editId === proveedor.id ? (
                                    <input
                                        type="text"
                                        value={editNombre}
                                        onChange={(e) => setEditNombre(e.target.value)}
                                    />
                                ) : (
                                    proveedor.nombre
                                )}
                            </td>
                            <td>
                                {editId === proveedor.id ? (
                                    <input
                                        type="text"
                                        value={editTelefono}
                                        onChange={(e) => setEditTelefono(e.target.value)}
                                    />
                                ) : (
                                    proveedor.telefono
                                )}
                            </td>
                            <td>
                                {editId === proveedor.id ? (
                                    <>
                                        <button onClick={() => actualizar(proveedor.id)}>Guardar</button>
                                        <button onClick={() => setEditId(null)}>Cancelar</button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => { setEditId(proveedor.id); setEditNombre(proveedor.nombre); setEditTelefono(proveedor.telefono); }}>Editar</button>
                                        <button onClick={() => eliminar(proveedor.id)}>Eliminar</button>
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