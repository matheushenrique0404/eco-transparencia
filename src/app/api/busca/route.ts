import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { normalizeForSearch, normalizeCPF, normalizeCNPJ } from '@/lib/normalizers'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const nome = searchParams.get('nome')
    const cpf = searchParams.get('cpf')
    const cnpj = searchParams.get('cnpj')

    // Validar que pelo menos um parâmetro foi fornecido
    if (!nome && !cpf && !cnpj) {
      return NextResponse.json(
        { error: 'Pelo menos um parâmetro de busca deve ser fornecido' },
        { status: 400 }
      )
    }

    // Construir condições de busca
    const whereConditions: Record<string, unknown> = {
      statusAtivo: true // Apenas empresas ativas (RN002)
    }

    // Busca por nome (case-insensitive e accent-insensitive)
    if (nome) {
      const nomeNormalizado = normalizeForSearch(nome)
      whereConditions.nomeNormalizado = {
        contains: nomeNormalizado,
        mode: 'insensitive'
      }
    }

    // Busca por CPF
    if (cpf) {
      const cpfNormalizado = normalizeCPF(cpf)
      if (!cpfNormalizado) {
        return NextResponse.json(
          { error: 'CPF inválido' },
          { status: 400 }
        )
      }

      // Buscar colaboradores com este CPF
      const colaboradores = await prisma.colaboradorTerceiro.findMany({
        where: {
          cpfNormalizado: cpfNormalizado,
          status: 'ativo'
        },
        select: {
          empresaId: true
        }
      })

      if (colaboradores.length > 0) {
        whereConditions.id = {
          in: colaboradores.map(c => c.empresaId).filter(Boolean)
        }
      } else {
        // Se não encontrou colaboradores, retornar array vazio
        return NextResponse.json({ empresas: [] })
      }
    }

    // Busca por CNPJ
    if (cnpj) {
      const cnpjNormalizado = normalizeCNPJ(cnpj)
      if (!cnpjNormalizado) {
        return NextResponse.json(
          { error: 'CNPJ inválido' },
          { status: 400 }
        )
      }

      whereConditions.cnpj = cnpjNormalizado
    }

    // Executar busca
    const empresas = await prisma.empresa.findMany({
      where: whereConditions,
      select: {
        id: true,
        nome: true,
        cnpj: true,
        score: true,
        metodologia: true,
        fatos: {
          select: {
            id: true,
            titulo: true,
            descricao: true,
            urlFonte: true,
            dataOcorrencia: true,
            base: true
          }
        },
        colaboradores: {
          where: {
            status: 'ativo'
          },
          select: {
            id: true,
            nome: true,
            cpf: true
          }
        }
      },
      orderBy: {
        score: 'desc' // Ordenar por score decrescente
      }
    })

    // Log da consulta
    await prisma.consultaLog.create({
      data: {
        tipoChave: cnpj ? 'CNPJ' : cpf ? 'CPF' : 'NOME',
        chaveValor: cnpj || cpf || nome || '',
        resultadoOk: empresas.length > 0
      }
    })

    return NextResponse.json({ empresas })

  } catch (error) {
    console.error('Erro na busca:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
