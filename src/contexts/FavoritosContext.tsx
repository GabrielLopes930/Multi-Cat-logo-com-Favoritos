import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { DataItem } from "../interfaces";

interface FavoritosContextProps {
  favoritos: DataItem[];
  addFavorito: (item: DataItem) => void;
}

export const FavoritosContext = createContext<FavoritosContextProps | undefined>(undefined);

export const FavoritosProvider = ({ children }: { children: ReactNode }) => {
  const [favoritos, setFavoritos] = useState<DataItem[]>([]);

  const addFavorito = (item: DataItem) => {
    setFavoritos((prev) => [...prev, item]);
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, addFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
};
