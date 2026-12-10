/**
 * Documento do cliente para o teste grátis: CPF ou CNPJ (numérico ou alfanumérico).
 * CNPJ alfanumérico (Receita Federal, desde julho/2026): 12 primeiros caracteres 0-9 ou A-Z,
 * 2 últimos numéricos; valor de cada caractere = código ASCII − 48 ('A' → 17 … 'Z' → 42).
 * Mesma regra de private.documento_valido no banco: mantenha os dois em sincronia.
 */
export function normalizeDocumento(value: string | null | undefined): string {
  return (value ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '');
}

function cnpjDigit(base: string): number {
  let weight = 2;
  let sum = 0;
  for (let i = base.length - 1; i >= 0; i--) {
    sum += (base.charCodeAt(i) - 48) * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

function cpfDigit(base: string): number {
  let sum = 0;
  for (let i = 0; i < base.length; i++) sum += Number(base[i]) * (base.length + 1 - i);
  const rest = (sum * 10) % 11;
  return rest === 10 ? 0 : rest;
}

export function isValidCnpj(value: string | null | undefined): boolean {
  const c = normalizeDocumento(value);
  if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(c) || /^(\d)\1{13}$/.test(c)) return false;
  const d1 = cnpjDigit(c.slice(0, 12));
  return c.endsWith(`${d1}${cnpjDigit(c.slice(0, 12) + d1)}`);
}

export function isValidCpf(value: string | null | undefined): boolean {
  const c = normalizeDocumento(value);
  if (!/^\d{11}$/.test(c) || /^(\d)\1{10}$/.test(c)) return false;
  const d1 = cpfDigit(c.slice(0, 9));
  return c.endsWith(`${d1}${cpfDigit(c.slice(0, 9) + d1)}`);
}

export function isValidDocumento(value: string | null | undefined): boolean {
  return isValidCpf(value) || isValidCnpj(value);
}
