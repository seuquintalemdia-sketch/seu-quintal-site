import { FOTOS, type Foto } from "./fotos";

/** Dados da empresa e textos fixos do site (aprovados pelo cliente nas diretrizes de 01/12/2026). */
export const EMPRESA = {
  nome: "Seu Quintal em Dia",
  slogan: "Cuidamos do seu espaço. Valorizamos seu patrimônio.",
  regiao: "Itaguaí e região",
  whatsapp: "5521965115310",
  whatsappExibicao: "(21) 96511-5310",
  assistente: "Jão",
  site: "https://seuquintalemdia.com.br",
  /** Canal do YouTube; vazio = ainda não existe (o site não mostra o link). */
  youtube: "",
} as const;

export type GrupoServico = "terreno" | "imovel" | "imagem";

export type Servico = {
  id: string;
  nome: string;
  resumo: string;
  itens: string[];
  foto: Foto;
  grupo: GrupoServico;
  /** Primeira mensagem que o botão manda ao Jão. */
  mensagem: string;
};

export const GRUPOS: Record<GrupoServico, string> = {
  terreno: "Terrenos e áreas externas",
  imovel: "Dentro do imóvel",
  imagem: "Imagem e venda",
};

/** Os 10 serviços do catálogo. Nada de paisagismo ou projeto de jardim: não é serviço da empresa. */
export const SERVICOS: Servico[] = [
  {
    id: "rocagem",
    nome: "Roçagem de terrenos e lotes",
    resumo: "Mato alto e capim fechado viram terreno limpo, seguro e pronto para usar ou vender.",
    itens: ["Lotes e terrenos baldios", "Mato alto e capim fechado", "Recolhimento do material roçado"],
    foto: FOTOS.rocagem,
    grupo: "terreno",
    mensagem: "Olá! Preciso roçar um terreno.",
  },
  {
    id: "capina",
    nome: "Capina e corte de grama",
    resumo: "Grama baixa e por igual, calçadas e cantos sem mato.",
    itens: ["Corte de grama", "Capina de calçadas e cantos", "Acabamento nas bordas"],
    foto: FOTOS.capina,
    grupo: "terreno",
    mensagem: "Olá! Quero capina e corte de grama.",
  },
  {
    id: "quintais",
    nome: "Limpeza de quintais e áreas externas",
    resumo: "Quintal, garagem e área de fora limpos e organizados de novo.",
    itens: ["Quintais", "Áreas externas e garagens", "Folhas, galhos e sujeira acumulada"],
    foto: FOTOS.quintal,
    grupo: "terreno",
    mensagem: "Olá! Quero limpar meu quintal.",
  },
  {
    id: "manutencao",
    nome: "Manutenção periódica",
    resumo: "O mato volta, a gente também: visitas na frequência que o seu imóvel pede.",
    itens: ["Semanal, quinzenal ou mensal", "Imóveis desocupados", "Residencial e comercial"],
    foto: FOTOS.manutencao,
    grupo: "terreno",
    mensagem: "Olá! Quero saber da manutenção periódica.",
  },
  {
    id: "pos-obra",
    nome: "Limpeza pós-obra",
    resumo: "Casa ou apartamento depois de obra ou reforma, prontos para morar.",
    itens: ["Casas e apartamentos", "Pó, respingos e restos de obra", "Áreas externas depois da obra"],
    foto: FOTOS.posObra,
    grupo: "imovel",
    mensagem: "Olá! Preciso de uma limpeza pós-obra.",
  },
  {
    id: "moveis",
    nome: "Montagem e desmontagem de móveis",
    resumo: "Móveis montados com cuidado, na mudança ou na chegada da loja.",
    itens: ["Montagem", "Desmontagem para mudança", "Residencial e comercial"],
    foto: FOTOS.moveis,
    grupo: "imovel",
    mensagem: "Olá! Preciso montar ou desmontar móveis.",
  },
  {
    id: "fotografia",
    nome: "Fotografia profissional",
    resumo: "Fotos bem iluminadas e bem enquadradas, que mostram o melhor do imóvel.",
    itens: ["Casas, apartamentos e terrenos", "Ambientes internos e externos", "Fotos prontas para anúncio"],
    foto: FOTOS.fotografia,
    grupo: "imagem",
    mensagem: "Olá! Quero fotos profissionais do meu imóvel.",
  },
  {
    id: "drone",
    nome: "Filmagem com drone",
    resumo: "Vídeo e fotos aéreas que mostram o terreno inteiro, o acesso e a vizinhança.",
    itens: ["Fotos aéreas", "Vídeo de apresentação", "Conforme as regras de voo do local"],
    foto: FOTOS.drone,
    grupo: "imagem",
    mensagem: "Olá! Quero filmagem com drone do meu imóvel.",
  },
  {
    id: "preparacao",
    nome: "Preparação de imóveis para venda",
    resumo: "Limpeza, roçagem e cuidado visual para o imóvel causar boa impressão na primeira visita.",
    itens: ["Limpeza do imóvel e do terreno", "Montagem e desmontagem de móveis", "Pequenos cuidados de apresentação"],
    foto: FOTOS.venda,
    grupo: "imagem",
    mensagem: "Olá! Quero preparar meu imóvel para vender.",
  },
  {
    id: "divulgacao",
    nome: "Divulgação imobiliária",
    resumo: "Seu imóvel na nossa vitrine, com página própria, e a manutenção em dia enquanto estiver à venda.",
    itens: ["Página própria com fotos e vídeo", "Manutenção enquanto estiver anunciado", "Sem exclusividade"],
    foto: FOTOS.divulgacao,
    grupo: "imagem",
    mensagem: "Olá! Quero anunciar meu imóvel com vocês.",
  },
];

/**
 * Como os serviços aparecem para o cliente: 5 grupos, sem repetir o que é a mesma coisa
 * (roçagem, capina e quintal são todos "limpezas"; foto e drone fazem parte da divulgação).
 * Cada grupo aponta para os serviços de SERVICOS que ele reúne.
 */
export type Categoria = {
  id: string;
  nome: string;
  /** Uma linha curta para o menu: o que tem dentro. */
  inclui: string;
  resumo: string;
  foto: Foto;
  servicos: string[];
  mensagem: string;
};

export const CATEGORIAS: Categoria[] = [
  {
    id: "limpezas",
    nome: "Limpezas diárias",
    inclui: "Roçagem, capina, corte de grama e quintais",
    resumo: "Roçagem de terrenos e lotes, capina, corte de grama e limpeza de quintais e áreas externas. Avulsa ou com manutenção periódica.",
    foto: FOTOS.rocagem,
    servicos: ["rocagem", "capina", "quintais", "manutencao"],
    mensagem: "Olá! Preciso de uma limpeza no meu terreno ou quintal.",
  },
  {
    id: "pos-obra",
    nome: "Limpeza pós-obra",
    inclui: "Casas e apartamentos depois de obra ou reforma",
    resumo: "Casa ou apartamento depois de obra ou reforma, prontos para morar.",
    foto: FOTOS.posObra,
    servicos: ["pos-obra"],
    mensagem: "Olá! Preciso de uma limpeza pós-obra.",
  },
  {
    id: "moveis",
    nome: "Montagem e desmontagem de móveis",
    inclui: "Na mudança ou na chegada da loja",
    resumo: "Móveis montados com cuidado, na mudança ou na chegada da loja.",
    foto: FOTOS.moveis,
    servicos: ["moveis"],
    mensagem: "Olá! Preciso montar ou desmontar móveis.",
  },
  {
    id: "preparacao",
    nome: "Preparação de imóvel para venda",
    inclui: "Limpeza, móveis e apresentação",
    resumo: "Limpeza, montagem e desmontagem de móveis e cuidado visual para o imóvel causar boa impressão na primeira visita.",
    foto: FOTOS.venda,
    servicos: ["preparacao"],
    mensagem: "Olá! Quero preparar meu imóvel para vender.",
  },
  {
    id: "divulgacao",
    nome: "Divulgação imobiliária",
    inclui: "Fotografia, drone e vitrine",
    resumo: "Fotografia profissional, filmagem com drone e página própria na nossa vitrine, com a manutenção em dia enquanto estiver à venda.",
    foto: FOTOS.divulgacao,
    servicos: ["fotografia", "drone", "divulgacao"],
    mensagem: "Olá! Quero anunciar meu imóvel com vocês.",
  },
];

export function servicosDa(c: Categoria): Servico[] {
  return c.servicos.map((id) => SERVICOS.find((s) => s.id === id)).filter((s): s is Servico => Boolean(s));
}

/** Passo a passo real da contratação: a ordem importa (por isso é numerado). */
export const PASSOS = [
  { titulo: "Conversa com o Jão", texto: "Pelo WhatsApp, a qualquer hora. Ele entende o que você precisa e marca a visita." },
  { titulo: "Visita técnica", texto: "A equipe vai até o local e avalia metragem, vegetação, acesso e o que precisa ser feito." },
  { titulo: "Orçamento", texto: "Você recebe a proposta para o seu caso, com valor justo e sem surpresa na execução." },
  { titulo: "Serviço feito", texto: "Executamos o combinado e mostramos o antes e o depois." },
];

export const FREQUENCIAS = [
  { nome: "Semanal", texto: "Para quintais de uso diário e áreas comerciais." },
  { nome: "Quinzenal", texto: "Um ritmo comum para manter a grama baixa no verão." },
  { nome: "Mensal", texto: "Para terrenos e imóveis desocupados ou à venda." },
];

export const PERGUNTAS = [
  {
    p: "Quanto custa limpar um terreno?",
    r: "Depende da metragem, do tipo de vegetação, do acesso e do que tem no terreno. Dois lotes do mesmo tamanho podem dar trabalhos bem diferentes, por isso o orçamento sai depois da visita técnica.",
  },
  {
    p: "Vocês atendem onde?",
    r: "Itaguaí e região. Se o seu imóvel fica numa cidade vizinha, chama o Jão que a gente confirma.",
  },
  {
    p: "Preciso de exclusividade para anunciar meu imóvel com vocês?",
    r: "Não. Você continua livre para anunciar onde quiser. A gente cuida da apresentação, da página na vitrine e da manutenção enquanto ele estiver à venda.",
  },
  {
    p: "Vocês fazem filmagem com drone em qualquer lugar?",
    r: "Depende do local, do clima e das autorizações para voo naquela área. A gente confirma a viabilidade na visita.",
  },
  {
    p: "Dá para contratar uma manutenção fixa?",
    r: "Dá. Depois da visita, a equipe sugere a frequência certa para o seu terreno: semanal, quinzenal, mensal ou do jeito que fizer sentido.",
  },
  {
    p: "Quem é o Jão?",
    r: "É o nosso assistente virtual no WhatsApp. Ele tira dúvidas, marca a visita técnica e chama uma pessoa da equipe sempre que precisa.",
  },
];
