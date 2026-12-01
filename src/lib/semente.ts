/** Números "aleatórios" sempre iguais para a mesma semente (desenho igual no servidor e no navegador). */
export function sorteador(semente: number) {
  let s = (semente * 9301 + 49297) % 233280 || 1;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
