'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, FileText, Download, Calendar, Search } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface ConsultaLog {
  id: string
  tipoChave: string
  chaveValor: string
  resultadoOk: boolean
  criadoEm: string
}

export default function RelatoriosPage() {
  const [logs, setLogs] = useState<ConsultaLog[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        setIsLoading(true)
        const response = await fetch('/api/admin/consulta-logs')
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Erro ao buscar logs')
        }

        setLogs(data.logs || [])
      } catch (err) {
        console.error('Erro ao buscar logs:', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLogs()
  }, [])

  const handleExportLogs = async () => {
    try {
      const response = await fetch('/api/admin/export-logs')
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `consulta-logs-${format(new Date(), 'yyyy-MM-dd')}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Erro ao exportar logs:', error)
    }
  }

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
            <h1 className="text-2xl font-bold">Relatórios</h1>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
            <div className="h-6 w-px bg-border" />
            <div>
              <h1 className="text-2xl font-bold">Relatórios e Auditoria</h1>
              <p className="text-muted-foreground">
                Histórico de consultas e exportações do sistema
              </p>
            </div>
          </div>
          
          <Button onClick={handleExportLogs} disabled={logs.length === 0}>
            <Download className="h-4 w-4 mr-2" />
            Exportar Logs
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Search className="h-5 w-5 text-eco-green" />
                <div>
                  <p className="text-2xl font-bold">{logs.length}</p>
                  <p className="text-sm text-muted-foreground">Total de Consultas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-eco-green" />
                <div>
                  <p className="text-2xl font-bold">
                    {logs.filter(log => log.resultadoOk).length}
                  </p>
                  <p className="text-sm text-muted-foreground">Consultas Bem-sucedidas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-eco-green" />
                <div>
                  <p className="text-2xl font-bold">
                    {logs.filter(log => {
                      const today = new Date()
                      const logDate = new Date(log.criadoEm)
                      return logDate.toDateString() === today.toDateString()
                    }).length}
                  </p>
                  <p className="text-sm text-muted-foreground">Hoje</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Download className="h-5 w-5 text-eco-green" />
                <div>
                  <p className="text-2xl font-bold">
                    {Math.round((logs.filter(log => log.resultadoOk).length / logs.length) * 100) || 0}%
                  </p>
                  <p className="text-sm text-muted-foreground">Taxa de Sucesso</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Consultas</CardTitle>
            <CardDescription>
              Registro de todas as consultas realizadas no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            {logs.length === 0 ? (
              <div className="text-center py-8">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Nenhuma consulta encontrada</h3>
                <p className="text-muted-foreground">
                  As consultas realizadas aparecerão aqui para auditoria.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-eco-green/10 rounded-full flex items-center justify-center">
                        <Search className="h-5 w-5 text-eco-green" />
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{log.chaveValor}</p>
                          <Badge variant="outline" className="text-xs">
                            {log.tipoChave}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(log.criadoEm), 'dd/MM/yyyy HH:mm:ss', { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                    
                    <Badge 
                      variant={log.resultadoOk ? "default" : "destructive"}
                      className="text-xs"
                    >
                      {log.resultadoOk ? 'Sucesso' : 'Sem resultado'}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
