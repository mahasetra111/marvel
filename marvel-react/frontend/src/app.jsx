import React, { useEffect, useState } from "react";
import API from "./api";
import CharacterForm from "../src/components/characterForm";
import CharacterList from "../src/components/characterList";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchCharacters = async () => {
    const res = await API.get("/personnages");
    setCharacters(res.data);
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const handleAdd = async (newChar) => {
    await API.post("/personnages", newChar);
    fetchCharacters();
  };

  const handleUpdate = async (id, updatedChar) => {
    await API.put(`/personnages/${id}`, updatedChar);
    setEditing(null);
    fetchCharacters();
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer ce personnage ?")) return;
    await API.delete(`/personnages/${id}`);
    fetchCharacters();
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>Personnages Marvel</h2>
        <CharacterList
          characters={characters}
          onEdit={(char) => setEditing(char)}
          onDelete={handleDelete}
        />
      </div>
      <div className="main-content">
        <h1>{editing ? "Modifier" : "Ajouter"} un personnage</h1>
        <CharacterForm
          key={editing?.id || "new"}
          initialData={editing}
          onCancel={() => setEditing(null)}
          onAdd={handleAdd}
          onUpdate={handleUpdate}
        />
      </div>
    </div>
  );
}
