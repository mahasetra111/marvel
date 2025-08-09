import React from "react";

export default function CharacterList({ characters, onEdit, onDelete }) {
  return (
    <ul className="character-list">
      {characters.length === 0 && <li>Aucun personnage</li>}
      {characters.map((char) => (
        <li key={char.id} className="character-item">
          <div>
            <strong>{char.nom}</strong> - {char.pouvoir}
          </div>
          <div className="actions">
            <button onClick={() => onEdit(char)} className="btn-edit">
              Modifier
            </button>
            <button onClick={() => onDelete(char.id)} className="btn-delete">
              Supprimer
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
