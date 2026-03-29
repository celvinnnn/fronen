import { useState } from "react";
import { router } from "@inertiajs/react";

export default function Marcas({ marcas }) {
    const [nombre, setNombre] = useState("");
    const [editId, setEditId] = useState(null);
    const [editNombre, setEditNombre] = useState("");

    const agregar = () => {
        router.post("/marcas", { nombre });
        setNombre("");
    };

    const actualizar = (id) => {
        router.put(`/marcas/${id}`, { nombre: editNombre });
        setEditId(null);
    };

    const eliminar = (id) => {
        if (confirm("¿Eliminar marca?")) {
            router.delete(`/marcas/${id}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Marcas</h1>

            <h2>Agregar Marca</h2>
            <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre"
            />
            <button onClick={agregar}>Agregar</button>

            <h2>Listado</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {marcas.map((marca) => (
                        <tr key={marca.id}>
                            <td>{marca.id}</td>
                            <td>
                                {editId === marca.id ? (
                                    <input
                                        type="text"
                                        value={editNombre}
                                        onChange={(e) => setEditNombre(e.target.value)}
                                    />
                                ) : (
                                    marca.nombre
                                )}
                            </td>
                            <td>
                                {editId === marca.id ? (
                                    <>
                                        <button onClick={() => actualizar(marca.id)}>Guardar</button>
                                        <button onClick={() => setEditId(null)}>Cancelar</button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => { setEditId(marca.id); setEditNombre(marca.nombre); }}>Editar</button>
                                        <button onClick={() => eliminar(marca.id)}>Eliminar</button>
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