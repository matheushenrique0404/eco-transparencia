import { BaseAdapterImpl, FatoData } from './base-adapter'

export class MTEAdapter extends BaseAdapterImpl {
  readonly nome = 'MTE'

  async buscarFatos(identificador: string): Promise<FatoData[]> {
    // Mock implementation - em produção, faria chamadas reais para API do MTE
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    const fatos: FatoData[] = []
    
    if (identificador.includes('12345678')) {
      fatos.push({
        titulo: 'Sem Pendências Trabalhistas',
        descricao: 'Nenhuma pendência trabalhista registrada',
        urlFonte: 'https://mte.gov.br/consulta',
        dataOcorrencia: new Date('2024-02-01')
      })
      
      fatos.push({
        titulo: 'Regularidade Previdenciária',
        descricao: 'Empresa em dia com as obrigações previdenciárias',
        urlFonte: 'https://mte.gov.br/previdencia',
        dataOcorrencia: new Date('2024-01-15')
      })
    } else if (identificador.includes('87654321')) {
      fatos.push({
        titulo: 'Pendência Trabalhista',
        descricao: 'Pendência registrada por descumprimento de normas trabalhistas',
        urlFonte: 'https://mte.gov.br/pendencias',
        dataOcorrencia: new Date('2023-10-15')
      })
      
      fatos.push({
        titulo: 'Multa por Trabalho Irregular',
        descricao: 'Multa aplicada por condições irregulares de trabalho',
        urlFonte: 'https://mte.gov.br/multas',
        dataOcorrencia: new Date('2023-09-20')
      })
    } else {
      fatos.push({
        titulo: 'Consulta Realizada',
        descricao: 'Empresa consultada na base do MTE',
        urlFonte: 'https://mte.gov.br',
        dataOcorrencia: new Date()
      })
    }
    
    return fatos
  }

  calcularScore(fatos: FatoData[]): number {
    if (fatos.length === 0) return 50
    
    let score = 50
    
    fatos.forEach(fato => {
      if (fato.titulo.includes('Sem Pendências')) {
        score += 20
      } else if (fato.titulo.includes('Regularidade')) {
        score += 15
      } else if (fato.titulo.includes('Pendência') || fato.titulo.includes('Multa')) {
        score -= 25
      } else if (fato.titulo.includes('Consulta')) {
        score += 5
      }
    })
    
    return Math.max(0, Math.min(100, score))
  }
}
