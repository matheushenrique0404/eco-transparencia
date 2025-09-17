import { BaseAdapterImpl, FatoData } from './base-adapter'

export class IBAMAAdapter extends BaseAdapterImpl {
  readonly nome = 'IBAMA'

  async buscarFatos(identificador: string): Promise<FatoData[]> {
    // Mock implementation - em produção, faria chamadas reais para API do IBAMA
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simular delay de API
    
    // Dados mockados baseados no identificador
    const fatos: FatoData[] = []
    
    if (identificador.includes('12345678')) {
      fatos.push({
        titulo: 'Licença Ambiental Regular',
        descricao: 'Empresa possui licença ambiental válida até 2025',
        urlFonte: 'https://ibama.gov.br/licencas',
        dataOcorrencia: new Date('2024-01-15')
      })
      
      fatos.push({
        titulo: 'Sem Multas Ambientais',
        descricao: 'Nenhuma multa ambiental registrada nos últimos 2 anos',
        urlFonte: 'https://ibama.gov.br/multas',
        dataOcorrencia: new Date('2024-02-01')
      })
    } else if (identificador.includes('87654321')) {
      fatos.push({
        titulo: 'Multa por Desmatamento',
        descricao: 'Multa aplicada por desmatamento ilegal em área de preservação',
        urlFonte: 'https://ibama.gov.br/multas',
        dataOcorrencia: new Date('2023-12-15')
      })
    } else {
      // Dados genéricos para outras empresas
      fatos.push({
        titulo: 'Consulta Realizada',
        descricao: 'Empresa consultada na base do IBAMA',
        urlFonte: 'https://ibama.gov.br',
        dataOcorrencia: new Date()
      })
    }
    
    return fatos
  }

  calcularScore(fatos: FatoData[]): number {
    if (fatos.length === 0) return 50
    
    let score = 50
    
    fatos.forEach(fato => {
      if (fato.titulo.includes('Licença') && fato.titulo.includes('Regular')) {
        score += 20
      } else if (fato.titulo.includes('Sem Multas')) {
        score += 15
      } else if (fato.titulo.includes('Multa')) {
        score -= 25
      } else if (fato.titulo.includes('Consulta')) {
        score += 5
      }
    })
    
    return Math.max(0, Math.min(100, score))
  }
}
