import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [datos, setDatos] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const url = "https://api.ingejei.com/robot";

  //GET
  useEffect(() => {
    const getData = async () => {
      const response = await axios.get(url);
      setDatos(response.data);
    };
    getData();
  }, []);

  //POST
  const addDato = async (dato) => {
    const response = await axios.post(url, dato);
    setDatos([...datos, response.data]);
  };

  //PUT
  const updateDato = async (id, updatedDato) => {
    await axios.put(`${url}/${id}`, updatedDato);
    setDatos(datos.map((dato) => (dato.id === id ? updatedDato : dato)));
  };

  //DELETE
  const deleteDato = async (id) => {
    await axios.delete(`${url}/${id}`);
    setDatos(datos.filter((dato) => dato.id !== id));
  };

  const handleEdit = (dato) => {
    setInput(dato.nombre);
    setEditingId(dato.id);
  };

  return (
    <>
      <section id="center">
        <div>
          <h2>CRUD Simple</h2>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe algo"
          />

          {editingId ? (
            <button onClick={updateDato}>Actualizar</button>
          ) : (
            <button onClick={addDato}>Agregar</button>
          )}

          <ul>
            {datos.map((dato) => (
              <li key={dato.id}>
                {dato.nombre}

                <button onClick={() => handleEdit(dato)}>Editar</button>
                <button onClick={() => deleteDato(dato.id)}>Eliminar</button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default App;
