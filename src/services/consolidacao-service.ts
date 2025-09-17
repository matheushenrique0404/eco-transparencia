import { BaseAdapter, FatoData } from '@/adapters/base-adapter'
import { IBAMAAdapter } from '@/adapters/ibama'
import { ICMBioAdapter } from '@/adapters/icmbio'
import { MTEAdapter } from '@/adapters/mte'
import { PortalTransparenciaAdapter } from '@/adapters/portal'
import { BasePublica } from '@prisma/client'

export class ConsolidacaoService {
  private adapters: Map<BasePublica, BaseAdapter> = new Map()

  constructor() {
    this.adapters.set(BasePublica.IBAMA, new IBAMAAdapter())
    this.adapters.set(BasePublica.ICMBIO, new ICMBioAdapter())
    this.adapters.set(BasePublica.MTE, new MTEAdapter())
    this.adapters.set(BasePublica.PORTAL_TRANSPARENCIA, new PortalTransparenciaAdapter())
  }

  /**
   * Consolida dados de todas as bases públicas para uma empresa
   */
  async consolidarDados(identificador: string): Promise<{
    fatos: Array<FatoData & { base: BasePublica }>
    scoreTotal: number
    scoresPorBase: Record<BasePublica, number>
  }> {
    const fatos: Array<FatoData & { base: BasePublica }> = []
    const scoresPorBase: Record<BasePublica, number> = {} as Record<BasePublica, number>

    // Buscar dados de todas as bases em paralelo
    const promises = Array.from(this.adapters.entries()).map(async ([base, adapter]) => {
      try {
        const fatosBase = await adapter.buscarFatos(identificador)
        const score = adapter.calcularScore(fatosBase)
        
        scoresPorBase[base] = score
        
        return fatosBase.map(fato => ({
          ...fato,
          base
        }))
      } catch (error) {
        console.error(`Erro ao buscar dados da base ${base}:`, error)
        scoresPorBase[base] = 50 // Score neutro em caso de erro
        return []
      }
    })

    const resultados = await Promise.all(promises)
    
    // Consolidar todos os fatos
    resultados.forEach(fatosBase => {
      fatos.push(...fatosBase)
    })

    // Calcular score total (média ponderada)
    const scoreTotal = this.calcularScoreTotal(scoresPorBase)

    return {
      fatos,
      scoreTotal,
      scoresPorBase
    }
  }

  /**
   * Calcula score total baseado nos scores de cada base
   */
  private calcularScoreTotal(scoresPorBase: Record<BasePublica, number>): number {
    const bases = Object.values(BasePublica)
    const scores = bases.map(base => scoresPorBase[base] || 50)
    
    // Média simples dos scores
    const soma = scores.reduce((acc, score) => acc + score, 0)
    return Math.round(soma / scores.length)
  }

  /**
   * Atualiza score de uma empresa específica
   */
  async atualizarScoreEmpresa(empresaId: string, identificador: string): Promise<{
    score: number
    fatos: Array<FatoData & { base: BasePublica }>
  }> {
    const dados = await this.consolidarDados(identificador)
    
    // Aqui você salvaria os dados no banco
    // Por enquanto, apenas retornamos os dados calculados
    
    return {
      score: dados.scoreTotal,
      fatos: dados.fatos
    }
  }

  /**
   * Lista todas as bases disponíveis
   */
  getBasesDisponiveis(): Array<{ base: BasePublica; nome: string }> {
    return Array.from(this.adapters.entries()).map(([base, adapter]) => ({
      base,
      nome: adapter.nome
    }))
  }
}
