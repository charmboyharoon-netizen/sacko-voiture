const NBSP = "\u00A0";

export function formatNumber(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

export function formatGNF(n: number): string {
  return `${formatNumber(n)}${NBSP}GNF`;
}

export function formatKm(n: number): string {
  return `${formatNumber(n)}${NBSP}km`;
}
