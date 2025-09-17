import { BaseAdapterImpl, FatoData } from './base-adapter'

export class PortalTransparenciaAdapter extends BaseAdapterImpl {
  readonly nome = 'Portal da Transparência'

  async buscarFatos(identificador: string): Promise<FatoData[]> {
    // Mock implementation - em produção, faria chamadas reais para API do Portal da Transparência
    await new Promise(resolve => setTimeout(resolve, 900))
    
    const fatos: FatoData[] = []
    
    if (identificador.includes('12345678')) {
      fatos.push({
        titulo: 'Contratos Públicos Ativos',
        descricao: '2 contratos ativos com órgãos públicos',
        urlFonte: 'https://portaldatransparencia.gov.br/contratos',
        dataOcorrencia: new Date('2024-01-20')
      })
      
      fatos.push({
        titulo: 'Repasses Recebidos',
        descricao: 'R$ 150.000 em repasses recebidos no último ano',
        urlFonte: 'https://portaldatransparencia.gov.br/repasses',
        dataOcorrencia: new Date('2024-01-15')
      })
    } else if (identificador.includes('87654321')) {
      fatos.push({
        titulo: 'Contrato Suspenso',
        descricao: 'Contrato suspenso por irregularidades na execução',
        urlFonte: 'https://portaldatransparencia.gov.br/contratos',
        dataOcorrencia: new Date('2023-12-10')
      })
      
      fatos.push({
        titulo: 'Multa por Descumprimento',
        descricao: 'Multa aplicada por descumprimento de cláusulas contratuais',
        urlFonte: 'https://portaldatransparencia.gov.br/multas',
        dataOcorrencia: new Date('2023-11-15')
      })
    } else {
      fatos.push({
        titulo: 'Consulta Realizada',
        descricao: 'Empresa consultada no Portal da Transparência',
        urlFonte: 'https://portaldatransparencia.gov.br',
        dataOcorrencia: new Date()
      })
    }
    
    return fatos
  }

  calcularScore(fatos: FatoData[]): number {
    if (fatos.length === 0) return 50
    
    let score = 50
    
    fatos.forEach(fato => {
      if (fato.titulo.includes('Contratos Ativos')) {
        score += 15
      } else if (fato.titulo.includes('Repasses')) {
        score += 10
      } else if (fato.titulo.includes('Suspenso') || fato.titulo.includes('Multa')) {
        score -= 20
      } else if (fato.titulo.includes('Consulta')) {
        score += 5
      }
    })
    
    return Math.max(0, Math.min(100, score))
  }
}
