'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScoreBadge } from '@/components/ScoreBadge'
import { FactsGrouped } from '@/components/FactsGrouped'
import { MethodologyCard } from '@/components/MethodologyCard'
import { ActionBar } from '@/components/ActionBar'
import { ArrowLeft, Building2, Calendar, Users, FileText } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Empresa {
  id: string
  nome: string
  cnpj: string
  score: number
  metodologia?: string | null
  statusAtivo: boolean
  criadoEm: string
  atualizadoEm: string
  fatos: Array<{
    id: string
    titulo: string
    descricao?: string | null
    urlFonte?: string | null
    dataOcorrencia?: string | null
    base: string
  }>
  colaboradores: Array<{
    id: string
    nome: string
    cpf: string
    dataInicio?: string | null
    dataFim?: string | null
    status: string
    contrato?: {
      numero: string
    } | null
  }>
  contratos: Array<{
    id: string
    numero: string
    criadoEm: string
    colaboradores: Array<{
      id: string
      nome: string
      cpf: string
    }>
  }>
}

export default function EntidadePage() {
  const params = useParams()
  const [empresa, setEmpresa] = useState<Empresa | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(`/api/empresa/${params.id}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Erro ao buscar empresa')
        }

        setEmpresa(data.empresa)
      } catch (err) {
        console.error('Erro ao buscar empresa:', err)
        setError(err instanceof Error ? err.message : 'Erro interno')
      } finally {
        setIsLoading(false)
      }
    }

    if (params.id) {
      fetchEmpresa()
    }
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-2xl font-bold">Carregando...</h1>
          </div>
          
          <div className="space-y-6">
            <Card className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-8 bg-muted rounded w-1/3 mb-4" />
                <div className="h-4 bg-muted rounded w-1/4" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (error || !empresa) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-2xl font-bold">Erro</h1>
          </div>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Empresa não encontrada</h3>
              <p className="text-muted-foreground mb-4">
                {error || 'A empresa solicitada não foi encontrada ou não está mais ativa.'}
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
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <div className="h-6 w-px bg-border" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-eco-green/10 rounded-full flex items-center justify-center">
              <Building2 className="h-6 w-6 text-eco-green" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{empresa.nome}</h1>
              <p className="text-muted-foreground">CNPJ: {empresa.cnpj}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Score Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Score Socioambiental</span>
                  <ScoreBadge score={empresa.score} size="lg" />
                </CardTitle>
                <CardDescription>
                  Pontuação baseada em dados consolidados de múltiplas bases públicas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>{empresa.fatos.length} fatos encontrados</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{empresa.colaboradores.length} colaboradores</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      Atualizado em {format(new Date(empresa.atualizadoEm), 'dd/MM/yyyy', { locale: ptBR })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Facts */}
            <FactsGrouped fatos={empresa.fatos} />

            {/* Colaboradores */}
            {empresa.colaboradores.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Colaboradores Ativos</CardTitle>
                  <CardDescription>
                    Pessoas vinculadas a esta empresa
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {empresa.colaboradores.map((colaborador) => (
                      <div key={colaborador.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{colaborador.nome}</p>
                          <p className="text-sm text-muted-foreground">CPF: {colaborador.cpf}</p>
                          {colaborador.contrato && (
                            <p className="text-sm text-muted-foreground">
                              Contrato: {colaborador.contrato.numero}
                            </p>
                          )}
                        </div>
                        <Badge variant="outline">
                          {colaborador.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contratos */}
            {empresa.contratos.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Contratos</CardTitle>
                  <CardDescription>
                    Contratos ativos desta empresa
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {empresa.contratos.map((contrato) => (
                      <div key={contrato.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{contrato.numero}</p>
                          <p className="text-sm text-muted-foreground">
                            Criado em {format(new Date(contrato.criadoEm), 'dd/MM/yyyy', { locale: ptBR })}
                          </p>
                        </div>
                        <Badge variant="outline">
                          {contrato.colaboradores.length} colaboradores
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ações</CardTitle>
              </CardHeader>
              <CardContent>
                <ActionBar 
                  empresaId={empresa.id} 
                  empresaNome={empresa.nome}
                  className="flex-col gap-2"
                />
              </CardContent>
            </Card>

            {/* Methodology */}
            <MethodologyCard metodologia={empresa.metodologia} />

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informações da Empresa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium">Status</p>
                  <Badge variant={empresa.statusAtivo ? "default" : "destructive"}>
                    {empresa.statusAtivo ? 'Ativo' : 'Inativo'}
                  </Badge>
                </div>
                
                <div>
                  <p className="text-sm font-medium">Data de Criação</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(empresa.criadoEm), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm font-medium">Última Atualização</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(empresa.atualizadoEm), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
