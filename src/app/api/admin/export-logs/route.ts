import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const logs = await prisma.consultaLog.findMany({
      orderBy: {
        criadoEm: 'desc'
      }
    })

    // Gerar CSV
    const csvLines: string[] = []
    
    // Header
    csvLines.push('ID,Tipo de Chave,Chave Valor,Resultado OK,Data Criação')
    
    // Dados
    logs.forEach(log => {
      const resultadoOk = log.resultadoOk ? 'Sim' : 'Não'
      const dataCriacao = log.criadoEm.toISOString()
      
      csvLines.push(`${log.id},${log.tipoChave},"${log.chaveValor}",${resultadoOk},${dataCriacao}`)
    })
    
    const csvContent = csvLines.join('\n')
    const buffer = Buffer.from(csvContent, 'utf-8')

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="consulta-logs-${new Date().toISOString().split('T')[0]}.csv"`,
        'Content-Length': buffer.length.toString()
      }
    })

  } catch (error) {
    console.error('Erro ao exportar logs:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
