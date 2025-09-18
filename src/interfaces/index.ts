// interfaces/index.ts
export interface Animal {
  id: string;  // mudar de number para string
  nome: string;
  especie: string;
  imagem?: string; // Se tiver campo imagem no JSON
}

export interface Livro {
  id: number;
  nome?: string; 
  titulo?: string; 
  autor: string;
  ano: number;
  capa: string;
}


export interface Pessoa {
  id: number;
  nome: string;
  nascimento: string;
  area: string;
  foto: string;
}



export type DataItem = Animal | Livro | Pessoa;
