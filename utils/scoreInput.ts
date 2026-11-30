// Pontuação digitada à mão: só números inteiros, com sinal de menos opcional
// para penalidades. "1,5", "abc" ou "2-3" não entram mais na tabela.
export function sanitizeScoreInput(text: string): string {
  const trimmed = text.trim();
  const negative = trimmed.startsWith("-");
  const digits = trimmed.replace(/\D/g, "");
  return negative ? `-${digits}` : digits;
}

// Ao sair do campo: tira zeros à esquerda e descarta um "-" sozinho
export function normalizeScoreInput(text: string): string {
  const sanitized = sanitizeScoreInput(text);
  if (sanitized === "" || sanitized === "-") return "";
  return String(parseInt(sanitized, 10));
}

// Valor numérico de uma célula; vazia ou inválida conta como 0
export function parseScore(value: string | undefined): number {
  const parsed = parseFloat(value ?? "");
  return Number.isFinite(parsed) ? parsed : 0;
}
