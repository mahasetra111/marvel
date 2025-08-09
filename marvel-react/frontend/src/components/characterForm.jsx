import React, { useState, useEffect } from "react";

export default function CharacterForm({
  initialData,
  onAdd,
  onUpdate,
  onCancel,
}) {
  const [nom, setNom] = useState("");
  const [pouvoir, setPouvoir] = useState("");

  useEffect(() => {
    if (initialData) {
      setNom(initialData.nom);
      setPouvoir(initialData.pouvoir);
    } else {
      setNom("");
      setPouvoir("");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nom.trim() || !pouvoir.trim()) return;

    if (initialData?.id) {
      onUpdate(initialData.id, { nom, pouvoir });
    } else {
      onAdd({ nom, pouvoir });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>Nom</label>
      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Iron Man"
        required
      />

      <label>Pouvoir</label>
      <input
        type="text"
        value={pouvoir}
        onChange={(e) => setPouvoir(e.target.value)}
        placeholder="Armure high-tech"
        required
      />

      <div className="buttons">
        <button type="submit" className="btn-primary">
          {initialData ? "Enregistrer" : "Ajouter"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-cancel"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
