/**
 * Vídeos do canal no YouTube (o id é o que vem depois de watch?v=). Enquanto a lista estiver
 * vazia, a seção de vídeos mostra só o convite, sem vídeo de mentira.
 */
export interface Video {
  id: string;
  titulo: string;
  resumo: string;
}

export const VIDEOS: Video[] = [];
