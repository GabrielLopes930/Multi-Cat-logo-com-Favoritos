import { useContext } from "react";
import { FavoritosContext } from "../contexts/FavoritosContext";
import Card from "./Card";
import dados from "../data/dados.json";
import type { Pessoa } from "../interfaces";

const Pessoas = () => {
  const context = useContext(FavoritosContext);
  if (!context) {
    throw new Error("FavoritosContext não encontrado. Certifique-se que Pessoas está dentro do FavoritosProvider.");
  }
  const { addFavorito } = context;

  const pessoasFormatadas: Pessoa[] = dados.pessoas.map((pessoa) => ({
    id: Number(pessoa.id),
    nome: pessoa.nome,
    nascimento: pessoa.nascimento,
    area: pessoa.area,
    foto: pessoa.foto,
  }));
  

  return (
    <div>
      <h1>Pessoas</h1>
      {pessoasFormatadas.map((pessoa) => (
        <Card key={pessoa.id} item={pessoa} onAddFavorito={addFavorito} />
      ))}
    </div>
  );
};

export default Pessoas;
