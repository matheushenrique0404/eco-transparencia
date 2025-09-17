import { prisma } from '@/lib/prisma'
import { ConsolidacaoService } from '@/services/consolidacao-service'
import { BasePublica } from '@prisma/client'

/**
 * Job ETL para popular dados de exemplo e atualizar scores
 */
export class ETLJob {
  private consolidacaoService = new ConsolidacaoService()

  /**
   * Executa o job ETL completo
   */
  async executar(): Promise<void> {
    console.log('🚀 Iniciando job ETL...')

    try {
      // 1. Buscar todas as empresas ativas
      const empresas = await prisma.empresa.findMany({
        where: { statusAtivo: true }
      })

      console.log(`📊 Encontradas ${empresas.length} empresas para processar`)

      // 2. Processar cada empresa
      for (const empresa of empresas) {
        await this.processarEmpresa(empresa.id, empresa.cnpj)
      }

      console.log('✅ Job ETL concluído com sucesso!')
    } catch (error) {
      console.error('❌ Erro no job ETL:', error)
      throw error
    }
  }

  /**
   * Processa uma empresa específica
   */
  private async processarEmpresa(empresaId: string, cnpj: string): Promise<void> {
    try {
      console.log(`🔄 Processando empresa ${cnpj}...`)

      // Consolidar dados de todas as bases
      const dados = await this.consolidacaoService.consolidarDados(cnpj)

      // Remover fatos existentes
      await prisma.fato.deleteMany({
        where: { empresaId }
      })

      // Criar novos fatos
      if (dados.fatos.length > 0) {
        await Promise.all(
          dados.fatos.map(fato =>
            prisma.fato.create({
              data: {
                empresaId,
                base: fato.base as BasePublica,
                titulo: fato.titulo,
                descricao: fato.descricao,
                urlFonte: fato.urlFonte,
                dataOcorrencia: fato.dataOcorrencia
              }
            })
          )
        )
      }

      // Atualizar score
      await prisma.empresa.update({
        where: { id: empresaId },
        data: {
          score: dados.scoreTotal,
          metodologia: `Score atualizado em ${new Date().toLocaleDateString('pt-BR')} baseado em dados de ${Object.keys(dados.scoresPorBase).length} bases públicas.`
        }
      })

      console.log(`✅ Empresa ${cnpj} processada - Score: ${dados.scoreTotal}`)
    } catch (error) {
      console.error(`❌ Erro ao processar empresa ${cnpj}:`, error)
    }
  }

  /**
   * Cria dados de exemplo para demonstração
   */
  async criarDadosExemplo(): Promise<void> {
    console.log('🎭 Criando dados de exemplo...')

    // Empresas de exemplo
    const empresasExemplo = [
      {
        cnpj: '12345678000195',
        nome: 'Empresa Demo Ltda',
        nomeNormalizado: 'empresa demo ltda',
        score: 75,
        metodologia: 'Score baseado em análise de conformidade ambiental, trabalhista e transparência fiscal.'
      },
      {
        cnpj: '87654321000123',
        nome: 'Empresa Problemática S/A',
        nomeNormalizado: 'empresa problematica s/a',
        score: 25,
        metodologia: 'Score baixo devido a irregularidades registradas em múltiplas bases.'
      },
      {
        cnpj: '11111111000111',
        nome: 'Empresa Excelente Ltda',
        nomeNormalizado: 'empresa excelente ltda',
        score: 95,
        metodologia: 'Score alto devido à excelente conformidade em todas as bases consultadas.'
      }
    ]

    // Criar empresas
    for (const empresaData of empresasExemplo) {
      const empresa = await prisma.empresa.upsert({
        where: { cnpj: empresaData.cnpj },
        update: empresaData,
        create: empresaData
      })

      // Criar fatos de exemplo baseados no CNPJ
      await this.criarFatosExemplo(empresa.id, empresa.cnpj)
    }

    console.log('✅ Dados de exemplo criados!')
  }

  /**
   * Cria fatos de exemplo para uma empresa
   */
  private async criarFatosExemplo(empresaId: string, cnpj: string): Promise<void> {
    const fatosExemplo: Array<{
      base: BasePublica
      titulo: string
      descricao: string
      urlFonte: string
      dataOcorrencia: Date
    }> = []

    if (cnpj.includes('12345678')) {
      // Empresa Demo - score médio
      fatosExemplo.push(
        {
          base: BasePublica.IBAMA,
          titulo: 'Licença Ambiental Regular',
          descricao: 'Empresa possui licença ambiental válida até 2025',
          urlFonte: 'https://ibama.gov.br/licencas',
          dataOcorrencia: new Date('2024-01-15')
        },
        {
          base: BasePublica.MTE,
          titulo: 'Sem Pendências Trabalhistas',
          descricao: 'Nenhuma pendência trabalhista registrada',
          urlFonte: 'https://mte.gov.br/consulta',
          dataOcorrencia: new Date('2024-02-01')
        },
        {
          base: BasePublica.PORTAL_TRANSPARENCIA,
          titulo: 'Contratos Públicos Ativos',
          descricao: '2 contratos ativos com órgãos públicos',
          urlFonte: 'https://portaldatransparencia.gov.br',
          dataOcorrencia: new Date('2024-01-20')
        }
      )
    } else if (cnpj.includes('87654321')) {
      // Empresa Problemática - score baixo
      fatosExemplo.push(
        {
          base: BasePublica.IBAMA,
          titulo: 'Multa por Desmatamento',
          descricao: 'Multa aplicada por desmatamento ilegal em área de preservação',
          urlFonte: 'https://ibama.gov.br/multas',
          dataOcorrencia: new Date('2023-12-15')
        },
        {
          base: BasePublica.MTE,
          titulo: 'Pendência Trabalhista',
          descricao: 'Pendência registrada por descumprimento de normas trabalhistas',
          urlFonte: 'https://mte.gov.br/pendencias',
          dataOcorrencia: new Date('2023-10-15')
        }
      )
    } else if (cnpj.includes('11111111')) {
      // Empresa Excelente - score alto
      fatosExemplo.push(
        {
          base: BasePublica.IBAMA,
          titulo: 'Licença Ambiental Regular',
          descricao: 'Empresa possui licença ambiental válida até 2026',
          urlFonte: 'https://ibama.gov.br/licencas',
          dataOcorrencia: new Date('2024-01-15')
        },
        {
          base: BasePublica.ICMBIO,
          titulo: 'Conformidade com Unidades de Conservação',
          descricao: 'Empresa em conformidade com as unidades de conservação federais',
          urlFonte: 'https://icmbio.gov.br',
          dataOcorrencia: new Date('2024-01-20')
        },
        {
          base: BasePublica.MTE,
          titulo: 'Sem Pendências Trabalhistas',
          descricao: 'Nenhuma pendência trabalhista registrada',
          urlFonte: 'https://mte.gov.br/consulta',
          dataOcorrencia: new Date('2024-02-01')
        },
        {
          base: BasePublica.PORTAL_TRANSPARENCIA,
          titulo: 'Contratos Públicos Ativos',
          descricao: '5 contratos ativos com órgãos públicos',
          urlFonte: 'https://portaldatransparencia.gov.br',
          dataOcorrencia: new Date('2024-01-20')
        }
      )
    }

    // Criar fatos no banco
    for (const fato of fatosExemplo) {
      await prisma.fato.create({
        data: {
          empresaId,
          base: fato.base,
          titulo: fato.titulo,
          descricao: fato.descricao,
          urlFonte: fato.urlFonte,
          dataOcorrencia: fato.dataOcorrencia
        }
      })
    }
  }
}
