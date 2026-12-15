// types/superior_item.ts

// Tipos de itens que podem receber melhorias
export type ItemCategory = 
  "Arma" | 
  "Armadura" | 
  "Escudo" | 
  "Esotérico" | 
  "Vestuário" | 
  "Ferramenta" | 
  "Munição" | 
  "Aventura" |
  "Qualquer";

export type MaterialType = 
  "Aço-Rubi" | 
  "Adamante" | 
  "Gelo Eterno" | 
  "Madeira Tollon" | 
  "Matéria Vermelha" | 
  "Couro de Dragão" | 
  "Mitral"
  | "Casco de Monstro"
  | "Couraça de Kaiju"
  | "Couro de Bulette"
  | "Cristal de Sol"
  | "Lanajuste"
  | "Pena de Kraken"
  | "Prata"
  | "Chifre de Monstro"
  | "Hajalbar"
  | "Arcanium"
  | "Necrotaurite"
  | "Cera de Abelha-Grifo"
  | "Carapaça de Ankthyr"
  | "Osso Entalhado"
  | "Gorádio"
  | "Fio-de-aço"
  | "Quitina Razza";

export type MaterialItemCategory = 
  "Arma" | 
  "Armadura Leve" | 
  "Armadura Pesada" | 
  "Escudo" | 
  "Esotéricos";

export interface MaterialPriceRow {
  material: MaterialType;
  Arma: string;
  "Armadura Leve": string;
  "Armadura Pesada": string;
  Escudo: string;
  Esotéricos: string;
  description: string;
  description_arma?: string;
  description_armadura?: string;
  description_esoterico?: string;
  description_municao?: string;
  description_escudo?: string;
  origin?: string;
}

// Tabela 3-7: Preço de Melhorias
export interface PriceImprovement {
  level: number; // Nível da melhoria (1 a 4)
  priceIncrease: string; // Aumento no Preço (Ex: "+ T$ 300")
  cdIncrease: string; // Aumento na CD (Ex: "+5")
}

// Tabela 3-8: Melhorias
export interface Improvement {
  id: string;
  name: string;
  effect: string;
  category: ItemCategory[]; // Onde a melhoria pode ser aplicada
  description: string; // Descrição detalhada para o card (AGORA OBRIGATÓRIO)
  origin?: string;
}