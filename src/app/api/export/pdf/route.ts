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
        }
      }
    })

    if (!empresa) {
      return NextResponse.json(
        { error: 'Empresa não encontrada' },
        { status: 404 }
      )
    }

    // Por enquanto, retornar um PDF simples em texto
    // Em produção, você usaria @react-pdf/renderer ou puppeteer
    const pdfContent = `
%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length 200
>>
stream
BT
/F1 12 Tf
100 700 Td
(Eco Transparência - Relatório Socioambiental) Tj
0 -20 Td
(Empresa: ${empresa.nome}) Tj
0 -20 Td
(CNPJ: ${empresa.cnpj}) Tj
0 -20 Td
(Score: ${empresa.score}/100) Tj
0 -40 Td
(Fatos encontrados: ${empresa.fatos.length}) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000204 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
454
%%EOF
    `

    const buffer = Buffer.from(pdfContent, 'utf-8')

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${empresa.nome}-relatorio.pdf"`,
        'Content-Length': buffer.length.toString()
      }
    })

  } catch (error) {
    console.error('Erro ao gerar PDF:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}