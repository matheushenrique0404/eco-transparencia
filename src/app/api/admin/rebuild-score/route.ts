import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ConsolidacaoService } from '@/services/consolidacao-service'
import { BasePublica } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const empresaId = searchParams.get('empresaId')

    if (!empresaId) {
      return NextResponse.json(
        { error: 'ID da empresa é obrigatório' },
        { status: 400 }
      )
    }

    // Buscar empresa
    const empresa = await prisma.empresa.findUnique({
      where: { id: empresaId }
    })

    if (!empresa) {
      return NextResponse.json(
        { error: 'Empresa não encontrada' },
        { status: 404 }
      )
    }

    // Consolidar dados de todas as bases
    const consolidacaoService = new ConsolidacaoService()
    const dados = await consolidacaoService.consolidarDados(empresa.cnpj)

    // Atualizar fatos existentes (remover e recriar)
    await prisma.fato.deleteMany({
      where: { empresaId }
    })

    // Criar novos fatos
    const novosFatos = await Promise.all(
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

    // Atualizar score da empresa
    const empresaAtualizada = await prisma.empresa.update({
      where: { id: empresaId },
      data: {
        score: dados.scoreTotal,
        metodologia: `Score recalculado em ${new Date().toLocaleDateString('pt-BR')} baseado em dados de ${Object.keys(dados.scoresPorBase).length} bases públicas.`
      }
    })

    return NextResponse.json({
      success: true,
      empresa: empresaAtualizada,
      fatos: novosFatos,
      scoreAnterior: empresa.score,
      scoreNovo: dados.scoreTotal,
      scoresPorBase: dados.scoresPorBase
    })

  } catch (error) {
    console.error('Erro ao rebuild score:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
