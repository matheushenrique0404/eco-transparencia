import { BaseAdapterImpl, FatoData } from './base-adapter'

export class ICMBioAdapter extends BaseAdapterImpl {
  readonly nome = 'ICMBio'

  async buscarFatos(identificador: string): Promise<FatoData[]> {
    // Mock implementation - em produção, faria chamadas reais para API do ICMBio
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const fatos: FatoData[] = []
    
    if (identificador.includes('12345678')) {
      fatos.push({
        titulo: 'Conformidade com Unidades de Conservação',
        descricao: 'Empresa em conformidade com as unidades de conservação federais',
        urlFonte: 'https://icmbio.gov.br',
        dataOcorrencia: new Date('2024-01-20')
      })
      
      fatos.push({
        titulo: 'Autorização para Pesquisa',
        descricao: 'Autorização concedida para atividades de pesquisa em área protegida',
        urlFonte: 'https://icmbio.gov.br/autorizacoes',
        dataOcorrencia: new Date('2024-02-10')
      })
    } else if (identificador.includes('87654321')) {
      fatos.push({
        titulo: 'Infração em Unidade de Conservação',
        descricao: 'Infração registrada por atividades não autorizadas em área protegida',
        urlFonte: 'https://icmbio.gov.br/infracoes',
        dataOcorrencia: new Date('2023-11-20')
      })
    } else {
      fatos.push({
        titulo: 'Consulta Realizada',
        descricao: 'Empresa consultada na base do ICMBio',
        urlFonte: 'https://icmbio.gov.br',
        dataOcorrencia: new Date()
      })
    }
    
    return fatos
  }

  calcularScore(fatos: FatoData[]): number {
    if (fatos.length === 0) return 50
    
    let score = 50
    
    fatos.forEach(fato => {
      if (fato.titulo.includes('Conformidade')) {
        score += 25
      } else if (fato.titulo.includes('Autorização')) {
        score += 15
      } else if (fato.titulo.includes('Infração')) {
        score -= 30
      } else if (fato.titulo.includes('Consulta')) {
        score += 5
      }
    })
    
    return Math.max(0, Math.min(100, score))
  }
}
