import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const empresaId = searchParams.get('empresaId')

    if (!empresaId) {
      return NextResponse.json(
        { error: 'ID da empresa é obrigatório' },
        { status: 400 }
      )
    }

    const empresa = await prisma.empresa.findUnique({
      where: {
        id: empresaId,
        statusAtivo: true
      },
      include: {
        fatos: {
          orderBy: {
            dataOcorrencia: 'desc'
          }
        },
        colaboradores: {
          where: {
            status: 'ativo'
          }
        },
        contratos: true
      }
    })

    if (!empresa) {
      return NextResponse.json(
        { error: 'Empresa não encontrada' },
        { status: 404 }
      )
    }

    // Gerar CSV
    const csvLines: string[] = []
    
    // Header
    csvLines.push('Campo,Valor')
    
    // Informações básicas da empresa
    csvLines.push(`Nome,${empresa.nome}`)
    csvLines.push(`CNPJ,${empresa.cnpj}`)
    csvLines.push(`Score Socioambiental,${empresa.score}`)
    csvLines.push(`Status,${empresa.statusAtivo ? 'Ativo' : 'Inativo'}`)
    csvLines.push(`Data de Criação,${empresa.criadoEm.toISOString()}`)
    csvLines.push(`Última Atualização,${empresa.atualizadoEm.toISOString()}`)
    
    // Linha vazia
    csvLines.push('')
    csvLines.push('FATOS E OCORRÊNCIAS')
    csvLines.push('Base,Título,Descrição,Data Ocorrência,URL Fonte')
    
    // Fatos
    empresa.fatos.forEach(fato => {
      const titulo = `"${fato.titulo.replace(/"/g, '""')}"`
      const descricao = fato.descricao ? `"${fato.descricao.replace(/"/g, '""')}"` : ''
      const dataOcorrencia = fato.dataOcorrencia ? fato.dataOcorrencia.toISOString().split('T')[0] : ''
      const urlFonte = fato.urlFonte ? `"${fato.urlFonte.replace(/"/g, '""')}"` : ''
      
      csvLines.push(`${fato.base},${titulo},${descricao},${dataOcorrencia},${urlFonte}`)
    })
    
    // Linha vazia
    csvLines.push('')
    csvLines.push('COLABORADORES')
    csvLines.push('Nome,CPF,Data Início,Data Fim,Status')
    
    // Colaboradores
    empresa.colaboradores.forEach(colaborador => {
      const dataInicio = colaborador.dataInicio ? colaborador.dataInicio.toISOString().split('T')[0] : ''
      const dataFim = colaborador.dataFim ? colaborador.dataFim.toISOString().split('T')[0] : ''
      
      csvLines.push(`"${colaborador.nome.replace(/"/g, '""')}",${colaborador.cpf},${dataInicio},${dataFim},${colaborador.status}`)
    })
    
    // Linha vazia
    csvLines.push('')
    csvLines.push('CONTRATOS')
    csvLines.push('Número,Data de Criação')
    
    // Contratos
    empresa.contratos.forEach(contrato => {
      const dataCriacao = contrato.criadoEm.toISOString().split('T')[0]
      csvLines.push(`"${contrato.numero.replace(/"/g, '""')}",${dataCriacao}`)
    })
    
    const csvContent = csvLines.join('\n')
    const buffer = Buffer.from(csvContent, 'utf-8')

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${empresa.nome}-dados.csv"`,
        'Content-Length': buffer.length.toString()
      }
    })

  } catch (error) {
    console.error('Erro ao gerar CSV:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
