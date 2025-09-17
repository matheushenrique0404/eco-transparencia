import { NextRequest, NextResponse } from 'next/server'
import { ETLJob } from '@/jobs/etl-job'

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action') || 'run'

    const etlJob = new ETLJob()

    if (action === 'create-examples') {
      await etlJob.criarDadosExemplo()
      return NextResponse.json({
        success: true,
        message: 'Dados de exemplo criados com sucesso!'
      })
    } else {
      await etlJob.executar()
      return NextResponse.json({
        success: true,
        message: 'Job ETL executado com sucesso!'
      })
    }

  } catch (error) {
    console.error('Erro no job ETL:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}
