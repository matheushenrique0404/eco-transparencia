'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScoreBadge } from '@/components/ScoreBadge'
import { ArrowLeft, Building2, Users, FileText } from 'lucide-react'
import Link from 'next/link'

interface Empresa {
  id: string
  nome: string
  cnpj: string
  score: number
  metodologia?: string | null
  fatos: Array<{
    id: string
    titulo: string
    descricao?: string | null
    base: string
  }>
  colaboradores: Array<{
    id: string
    nome: string
    cpf: string
  }>
}

function ResultadosContent() {
  const searchParams = useSearchParams()
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(`/api/busca?${searchParams.toString()}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Erro na busca')
        }

        setEmpresas(data.empresas || [])
      } catch (err) {
        console.error('Erro ao buscar resultados:', err)
        setError(err instanceof Error ? err.message : 'Erro interno')
      } finally {
        setIsLoading(false)
      }
    }

    fetchResults()
  }, [searchParams])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link 
              href="/busca" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-2xl font-bold">Resultados da Busca</h1>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-1/3 mb-2" />
                  <div className="h-3 bg-muted rounded w-1/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link 
              href="/busca" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-2xl font-bold">Erro na Busca</h1>
          </div>
          
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-destructive mb-4">{error}</p>
              <Button asChild>
                <Link href="/busca">Tentar Novamente</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (empresas.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link 
              href="/busca" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-2xl font-bold">Nenhum Resultado</h1>
          </div>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Nenhuma empresa encontrada</h3>
              <p className="text-muted-foreground mb-4">
                Tente ajustar os critérios de busca ou verifique se os dados estão corretos.
              </p>
              <Button asChild>
                <Link href="/busca">Nova Busca</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link 
            href="/busca" 
            className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <div className="h-6 w-px bg-border" />
          <div>
            <h1 className="text-2xl font-bold">Resultados da Busca</h1>
            <p className="text-muted-foreground">
              {empresas.length} {empresas.length === 1 ? 'empresa encontrada' : 'empresas encontradas'}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {empresas.map((empresa) => (
            <Card key={empresa.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-eco-green/10 rounded-full flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-eco-green" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{empresa.nome}</CardTitle>
                      <CardDescription>CNPJ: {empresa.cnpj}</CardDescription>
                    </div>
                  </div>
                  <ScoreBadge score={empresa.score} size="lg" />
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    <span>{empresa.fatos.length} fatos encontrados</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{empresa.colaboradores.length} colaboradores ativos</span>
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    Última atualização: {new Date().toLocaleDateString('pt-BR')}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button asChild>
                    <Link href={`/entidade/${empresa.id}`}>
                      Ver Detalhes
                    </Link>
                  </Button>
                  
                  <Button variant="outline" asChild>
                    <Link href={`/entidade/${empresa.id}#fatos`}>
                      Ver Fatos
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ResultadosPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link 
              href="/busca" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-2xl font-bold">Carregando...</h1>
          </div>
        </div>
      </div>
    }>
      <ResultadosContent />
    </Suspense>
  )
}
