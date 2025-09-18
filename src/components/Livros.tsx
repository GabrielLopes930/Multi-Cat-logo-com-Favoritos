import { useContext } from "react";
import { FavoritosContext } from "../contexts/FavoritosContext";
import dados from "../data/dados.json";
import Card from "./Card";
import type { Livro } from "../interfaces";

const Livros = () => {
  const context = useContext(FavoritosContext);
  if (!context) {
    throw new Error("FavoritosContext não encontrado. Certifique-se que Livros está dentro do FavoritosProvider.");
  }
  const { addFavorito } = context;

  // Fazemos o "mapeamento" para o formato correto
  const livrosFormatados: Livro[] = dados.livros.map((livro) => ({
    id: Number(livro.id),         // converte id para number
    nome: livro.titulo,           // renomeia titulo para nome
    autor: livro.autor,
    ano: livro.ano,
    capa: livro.capa,
  }));

  return (
    <div>
      <h1>Livros</h1>
      {livrosFormatados.map((livro) => (
        <Card key={livro.id} item={livro} onAddFavorito={addFavorito} />
      ))}
    </div>
  );
};

export default Livros;
