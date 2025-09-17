/**
 * Interface comum para adapters de bases públicas
 */

export interface FatoData {
  titulo: string
  descricao?: string
  urlFonte?: string
  dataOcorrencia?: Date
}

export interface BaseAdapter {
  /**
   * Busca fatos relacionados a uma empresa
   */
  buscarFatos(identificador: string): Promise<FatoData[]>
  
  /**
   * Calcula score baseado nos fatos encontrados
   */
  calcularScore(fatos: FatoData[]): number
  
  /**
   * Nome da base pública
   */
  readonly nome: string
}

export abstract class BaseAdapterImpl implements BaseAdapter {
  abstract readonly nome: string
  
  abstract buscarFatos(identificador: string): Promise<FatoData[]>
  
  calcularScore(fatos: FatoData[]): number {
    // Implementação padrão: score baseado na quantidade de fatos
    // Quanto mais fatos positivos, maior o score
    if (fatos.length === 0) return 50 // Score neutro se não há dados
    
    // Lógica simples: cada fato positivo adiciona pontos
    // Em uma implementação real, isso seria mais complexo
    const scoreBase = 50
    const pontosPorFato = 10
    const maxScore = 100
    
    return Math.min(scoreBase + (fatos.length * pontosPorFato), maxScore)
  }
}
