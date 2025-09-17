/**
 * Utilitários de normalização para busca case-insensitive e accent-insensitive
 * Implementa as regras de negócio RN001 e RN002
 */

/**
 * Remove acentos de uma string
 */
export function removeAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

/**
 * Normaliza uma string para busca (remove acentos, converte para minúsculas, remove espaços extras)
 */
export function normalizeForSearch(str: string): string {
  return removeAccents(str)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

/**
 * Normaliza CPF removendo pontuação e validando formato
 */
export function normalizeCPF(cpf: string): string | null {
  // Remove tudo que não é dígito
  const digits = cpf.replace(/\D/g, '')
  
  // Verifica se tem 11 dígitos
  if (digits.length !== 11) {
    return null
  }
  
  // Verifica se não são todos os dígitos iguais
  if (/^(\d)\1{10}$/.test(digits)) {
    return null
  }
  
  return digits
}

/**
 * Normaliza CNPJ removendo pontuação e validando formato
 */
export function normalizeCNPJ(cnpj: string): string | null {
  // Remove tudo que não é dígito
  const digits = cnpj.replace(/\D/g, '')
  
  // Verifica se tem 14 dígitos
  if (digits.length !== 14) {
    return null
  }
  
  // Verifica se não são todos os dígitos iguais
  if (/^(\d)\1{13}$/.test(digits)) {
    return null
  }
  
  return digits
}

/**
 * Valida CPF usando algoritmo de validação
 */
export function validateCPF(cpf: string): boolean {
  const normalized = normalizeCPF(cpf)
  if (!normalized) return false
  
  // Algoritmo de validação do CPF
  let sum = 0
  for (let i = 0; i < 9; i++) {
    sum += parseInt(normalized[i]) * (10 - i)
  }
  let remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(normalized[9])) return false
  
  sum = 0
  for (let i = 0; i < 10; i++) {
    sum += parseInt(normalized[i]) * (11 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(normalized[10])) return false
  
  return true
}

/**
 * Valida CNPJ usando algoritmo de validação
 */
export function validateCNPJ(cnpj: string): boolean {
  const normalized = normalizeCNPJ(cnpj)
  if (!normalized) return false
  
  // Algoritmo de validação do CNPJ
  let sum = 0
  let weight = 2
  
  for (let i = 11; i >= 0; i--) {
    sum += parseInt(normalized[i]) * weight
    weight = weight === 9 ? 2 : weight + 1
  }
  
  let remainder = sum % 11
  const firstDigit = remainder < 2 ? 0 : 11 - remainder
  if (firstDigit !== parseInt(normalized[12])) return false
  
  sum = 0
  weight = 2
  
  for (let i = 12; i >= 0; i--) {
    sum += parseInt(normalized[i]) * weight
    weight = weight === 9 ? 2 : weight + 1
  }
  
  remainder = sum % 11
  const secondDigit = remainder < 2 ? 0 : 11 - remainder
  if (secondDigit !== parseInt(normalized[13])) return false
  
  return true
}

/**
 * Formata CPF para exibição (XXX.XXX.XXX-XX)
 */
export function formatCPF(cpf: string): string {
  const normalized = normalizeCPF(cpf)
  if (!normalized) return cpf
  
  return normalized.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

/**
 * Formata CNPJ para exibição (XX.XXX.XXX/XXXX-XX)
 */
export function formatCNPJ(cnpj: string): string {
  const normalized = normalizeCNPJ(cnpj)
  if (!normalized) return cnpj
  
  return normalized.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5')
}

/**
 * Detecta o tipo de identificador (CPF, CNPJ ou NOME)
 */
export function detectIdentifierType(value: string): 'CPF' | 'CNPJ' | 'NOME' {
  const digits = value.replace(/\D/g, '')
  
  if (digits.length === 11) {
    return 'CPF'
  } else if (digits.length === 14) {
    return 'CNPJ'
  } else {
    return 'NOME'
  }
}

/**
 * Aplica máscara de CPF conforme o usuário digita
 */
export function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, '')
  const maxLength = 11
  
  if (digits.length <= 3) {
    return digits
  } else if (digits.length <= 6) {
    return `${digits.slice(0, 3)}.${digits.slice(3)}`
  } else if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
  } else {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, maxLength)}`
  }
}

/**
 * Aplica máscara de CNPJ conforme o usuário digita
 */
export function maskCNPJ(value: string): string {
  const digits = value.replace(/\D/g, '')
  const maxLength = 14
  
  if (digits.length <= 2) {
    return digits
  } else if (digits.length <= 5) {
    return `${digits.slice(0, 2)}.${digits.slice(2)}`
  } else if (digits.length <= 8) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`
  } else if (digits.length <= 12) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`
  } else {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12, maxLength)}`
  }
}
