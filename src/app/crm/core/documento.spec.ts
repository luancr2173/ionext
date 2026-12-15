import { describe, it, expect } from 'vitest';
import { isValidCnpj, isValidCpf, isValidDocumento, normalizeDocumento } from './documento';

describe('documento (CPF/CNPJ)', () => {
  it('aceita CNPJ numérico válido, com ou sem máscara', () => {
    expect(isValidCnpj('11.222.333/0001-81')).toBe(true);
    expect(isValidCnpj('11222333000181')).toBe(true);
  });

  it('aceita CNPJ alfanumérico válido (exemplo da Receita Federal)', () => {
    expect(isValidCnpj('12.ABC.345/01DE-35')).toBe(true);
    expect(isValidCnpj('12abc34501de35')).toBe(true);
  });

  it('aceita CPF válido, com ou sem máscara', () => {
    expect(isValidCpf('529.982.247-25')).toBe(true);
    expect(isValidCpf('52998224725')).toBe(true);
  });

  it('recusa dígito errado, tamanho errado, sequência repetida e letras no CPF', () => {
    expect(isValidCnpj('11.222.333/0001-82')).toBe(false);
    expect(isValidCnpj('12.ABC.345/01DE-36')).toBe(false);
    expect(isValidCnpj('12ABC34501DEAB')).toBe(false);
    expect(isValidCnpj('00000000000000')).toBe(false);
    expect(isValidCpf('529.982.247-26')).toBe(false);
    expect(isValidCpf('111.111.111-11')).toBe(false);
    expect(isValidCpf('5299822472A')).toBe(false);
    expect(isValidDocumento('1234567890')).toBe(false);
    expect(isValidDocumento('')).toBe(false);
  });

  it('isValidDocumento aceita CPF ou CNPJ', () => {
    expect(isValidDocumento('529.982.247-25')).toBe(true);
    expect(isValidDocumento('11.222.333/0001-81')).toBe(true);
  });

  it('normaliza tirando máscara e passando para maiúsculas', () => {
    expect(normalizeDocumento(' 12.abc.345/01de-35 ')).toBe('12ABC34501DE35');
  });
});
