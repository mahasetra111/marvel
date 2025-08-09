import express from "express";
import cors from "cors";
import { personnages } from "./data.js";

const app = express();
app.use(cors());
app.use(express.json());

let idCounter = personnages.length + 1;

app.get("/api/personnages", (req, res) => {
  res.json(personnages);
});

app.post("/api/personnages", (req, res) => {
  const { nom, pouvoir } = req.body;
  if (!nom || !pouvoir) return res.status(400).json({ message: "Nom et pouvoir requis" });
  const newPerso = { id: idCounter++, nom, pouvoir };
  personnages.push(newPerso);
  res.status(201).json(newPerso);
});

app.put("/api/personnages/:id", (req, res) => {
  const { id } = req.params;
  const { nom, pouvoir } = req.body;
  const perso = personnages.find((p) => p.id == id);
  if (!perso) return res.status(404).json({ message: "Personnage non trouvé" });
  if (nom) perso.nom = nom;
  if (pouvoir) perso.pouvoir = pouvoir;
  res.json(perso);
});

app.delete("/api/personnages/:id", (req, res) => {
  const { id } = req.params;
  const index = personnages.findIndex((p) => p.id == id);
  if (index === -1) return res.status(404).json({ message: "Personnage non trouvé" });
  const removed = personnages.splice(index, 1);
  res.json(removed[0]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend démarré sur http://localhost:${PORT}`);
});
