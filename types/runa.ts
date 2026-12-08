export type RunaElemento = "gelo" | "fogo" | "ar";

export interface Runa {
  id: string;
  name: string;
  element: RunaElemento;
  description: string;
}