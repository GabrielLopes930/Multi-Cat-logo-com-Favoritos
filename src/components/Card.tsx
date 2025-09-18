import type { DataItem } from "../interfaces";

interface CardProps {
  item: DataItem;
  onAddFavorito: (item: DataItem) => void;
}

const Card = ({ item, onAddFavorito }: CardProps) => {
  const imageUrl =
    "imagem" in item
      ? item.imagem
      : "capa" in item
      ? item.capa
      : "foto" in item
      ? item.foto
      : "";

  const title =
    "nome" in item ? item.nome : "titulo" in item ? item.titulo : "";

  // ✅ Aqui estão os logs para depuração
  console.log("Card item:", item);
  console.log("Imagem resolvida:", imageUrl);

  return (
    <div className="card">
      {imageUrl && <img src={imageUrl} alt={title} width={200} height={150} />}
      <h2>{title}</h2>
      <button onClick={() => onAddFavorito(item)}>
        Adicionar aos Favoritos
      </button>
    </div>
  );
};
export default Card;
