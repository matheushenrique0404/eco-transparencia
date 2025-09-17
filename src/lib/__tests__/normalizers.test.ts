import { 
  normalizeCPF, 
  normalizeCNPJ, 
  validateCPF, 
  normalizeForSearch,
  formatCPF,
  formatCNPJ,
  detectIdentifierType
} from '../normalizers'

describe('normalizers', () => {
  describe('normalizeCPF', () => {
    it('removes punctuation from CPF', () => {
      expect(normalizeCPF('123.456.789-01')).toBe('12345678901')
      expect(normalizeCPF('12345678901')).toBe('12345678901')
    })

    it('returns null for invalid CPF length', () => {
      expect(normalizeCPF('123456789')).toBeNull()
      expect(normalizeCPF('123456789012')).toBeNull()
    })

    it('returns null for all same digits', () => {
      expect(normalizeCPF('11111111111')).toBeNull()
      expect(normalizeCPF('00000000000')).toBeNull()
    })
  })

  describe('normalizeCNPJ', () => {
    it('removes punctuation from CNPJ', () => {
      expect(normalizeCNPJ('12.345.678/0001-95')).toBe('12345678000195')
      expect(normalizeCNPJ('12345678000195')).toBe('12345678000195')
    })

    it('returns null for invalid CNPJ length', () => {
      expect(normalizeCNPJ('123456789')).toBeNull()
      expect(normalizeCNPJ('123456789012345')).toBeNull()
    })
  })

  describe('validateCPF', () => {
    it('validates correct CPF', () => {
      expect(validateCPF('12345678901')).toBe(true)
      expect(validateCPF('11144477735')).toBe(true)
    })

    it('rejects invalid CPF', () => {
      expect(validateCPF('12345678900')).toBe(false)
      expect(validateCPF('11111111111')).toBe(false)
    })
  })

  describe('normalizeForSearch', () => {
    it('normalizes text for search', () => {
      expect(normalizeForSearch('João Silva')).toBe('joao silva')
      expect(normalizeForSearch('  EMPRESA  LTDA  ')).toBe('empresa ltda')
      expect(normalizeForSearch('José & Cia')).toBe('jose & cia')
    })
  })

  describe('formatCPF', () => {
    it('formats CPF correctly', () => {
      expect(formatCPF('12345678901')).toBe('123.456.789-01')
    })

    it('returns original if invalid', () => {
      expect(formatCPF('123')).toBe('123')
    })
  })

  describe('formatCNPJ', () => {
    it('formats CNPJ correctly', () => {
      expect(formatCNPJ('12345678000195')).toBe('12.345.678/0001-95')
    })
  })

  describe('detectIdentifierType', () => {
    it('detects CPF', () => {
      expect(detectIdentifierType('12345678901')).toBe('CPF')
      expect(detectIdentifierType('123.456.789-01')).toBe('CPF')
    })

    it('detects CNPJ', () => {
      expect(detectIdentifierType('12345678000195')).toBe('CNPJ')
      expect(detectIdentifierType('12.345.678/0001-95')).toBe('CNPJ')
    })

    it('detects NOME for other cases', () => {
      expect(detectIdentifierType('Empresa Ltda')).toBe('NOME')
      expect(detectIdentifierType('123')).toBe('NOME')
    })
  })
})
