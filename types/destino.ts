export interface DestinoCapitulo {
  id: string;
  chip: string;
  title: string;
  /** Parágrafos com o texto original. "__TABELA__" marca a tabela Bônus do Destino;
   *  "__ITEM__" marca a linha de preço do item. */
  paragrafos: string[];
}

export interface MundoDosDeuses {
  id: string;
  name: string;
  /** Divindade dona do mundo (para o link da página de Deuses). */
  deus: string;
  /** Cor do ponto na Bússola da Sina, em "r,g,b". */
  cor: string;
  descricao: string;
  recrutamento: string;
  /** Linha "Parceiro: …" como está no texto. */
  parceiro: string;
}