// Animais.tsx
import { useContext } from "react";
import { FavoritosContext } from "../contexts/FavoritosContext";

import Card from "./Card";
import dados from "../data/dados.json";


const Animais = () => {
  const context = useContext(FavoritosContext);

  if (!context) {
    throw new Error("FavoritosContext não encontrado. Certifique-se que Animais está dentro do FavoritosProvider.");
  }

  const { addFavorito } = context;

  return (
    <div>
      <h1>Animais</h1>
      {dados.animais.map(animal => (
        <Card key={animal.id} item={animal} onAddFavorito={addFavorito} />
      ))}
    </div>
  );
};
export default Animais;
