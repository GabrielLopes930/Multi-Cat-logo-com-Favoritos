import { useContext } from "react";
import { FavoritosContext } from "../contexts/FavoritosContext";
import Card from "./Card";
import type { DataItem } from "../interfaces";

const Favoritos = () => {
  const context = useContext(FavoritosContext);

  if (!context) {
    throw new Error("FavoritosContext não encontrado. Certifique-se que Favoritos está dentro do FavoritosProvider.");
  }

  const { favoritos } = context;

  return (
    <div>
      <h1>Favoritos</h1>
      {favoritos.length > 0 ? (
        favoritos.map((item: DataItem) => (
          <Card key={item.id} item={item} onAddFavorito={() => {}} />
        ))
      ) : (
        <p>Você ainda não tem favoritos.</p>
      )}
    </div>
  );
};

export default Favoritos;
