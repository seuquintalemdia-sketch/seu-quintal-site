/**
 * Portfólio: SÓ trabalhos reais da empresa, com o antes e o depois do MESMO lugar.
 * Fotos em /public/portfolio/<id>/antes.jpg e depois.jpg. Enquanto a lista estiver vazia,
 * o site mostra a roçada ilustrada (sem fingir que é trabalho feito).
 */
export interface Trabalho {
  id: string;
  titulo: string;
  local: string;
  servico: string;
  antes: string;
  depois: string;
}

export const TRABALHOS: Trabalho[] = [];
