import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { error: 'ID da empresa é obrigatório' },
        { status: 400 }
      )
    }

    const empresa = await prisma.empresa.findUnique({
      where: {
        id,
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
          },
          include: {
            contrato: {
              select: {
                numero: true
              }
            }
          }
        },
        contratos: {
          include: {
            colaboradores: {
              where: {
                status: 'ativo'
              }
            }
          }
        }
      }
    })

    if (!empresa) {
      return NextResponse.json(
        { error: 'Empresa não encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json({ empresa })

  } catch (error) {
    console.error('Erro ao buscar empresa:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
