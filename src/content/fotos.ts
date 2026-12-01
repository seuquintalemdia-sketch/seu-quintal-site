/**
 * Fotos ILUSTRATIVAS do site, de bancos gratuitos (Pexels), baixadas e convertidas para WebP em
 * /public/fotos/. Autor, link original e licença de cada uma: IMAGE_CREDITS.md.
 *
 * Nenhuma delas é trabalho da empresa: por isso o portfólio (antes e depois) e os anúncios
 * reais NÃO usam estas fotos. Para trocar por uma foto própria, salve o arquivo em
 * /public/fotos/ e mude o `src` aqui; `posicao` ajusta o enquadramento (CSS object-position).
 */
export type Foto = { src: string; alt: string; posicao?: string };

const LISTA = {
  capa: {
    src: "/fotos/capa.webp",
    alt: "Casa contemporânea com fachada de pedra e vidro, cercada por jardim tropical bem cuidado",
    posicao: "62% 50%",
  },
  rocagem: {
    src: "/fotos/rocagem.webp",
    alt: "Profissional com equipamento de proteção roçando mato alto com roçadeira a gasolina, em Londrina (PR)",
    posicao: "50% 45%",
  },
  capina: {
    src: "/fotos/capina.webp",
    alt: "Profissional com equipamento de proteção aparando a grama de um gramado em Londrina (PR)",
  },
  quintal: {
    src: "/fotos/quintal.webp",
    alt: "Profissional de uniforme e capacete limpando área externa com soprador costal",
    posicao: "50% 40%",
  },
  posObra: {
    src: "/fotos/pos-obra.webp",
    alt: "Duas profissionais de limpeza trabalhando em uma sala com piso claro",
    posicao: "50% 60%",
  },
  moveis: {
    src: "/fotos/moveis.webp",
    alt: "Mãos usando parafusadeira para montar uma peça de móvel",
  },
  manutencao: {
    src: "/fotos/manutencao.webp",
    alt: "Profissional com equipamento de proteção aparando a grama de uma área verde em Londrina (PR)",
  },
  fotografia: {
    src: "/fotos/fotografia.webp",
    alt: "Fachada de casa contemporânea com palmeiras e entrada de carros, fotografada ao entardecer",
  },
  drone: {
    src: "/fotos/drone.webp",
    alt: "Drone compacto em voo baixo, pronto para fotografar de cima",
  },
  venda: {
    src: "/fotos/venda.webp",
    alt: "Casa com telhado cerâmico entre árvores e gramado, em dia de sol",
  },
  divulgacao: {
    src: "/fotos/divulgacao.webp",
    alt: "Vista aérea de bairro residencial brasileiro com casas, quintais e árvores",
  },
  valorizacao: {
    src: "/fotos/valorizacao.webp",
    alt: "Casa com varanda e telhado cerâmico, cercada de vegetação e flores, no interior do Brasil",
  },
  recorrente: {
    src: "/fotos/recorrente.webp",
    alt: "Dois profissionais com roçadeiras aparando a grama à beira da rua, em Londrina (PR)",
    posicao: "72% 50%",
  },
  aereaLote: {
    src: "/fotos/aerea-lote.webp",
    alt: "Vista aérea de cidade pequena brasileira cercada por terrenos verdes",
  },
} satisfies Record<string, Foto>;

export const FOTOS: Record<keyof typeof LISTA, Foto> = LISTA;
