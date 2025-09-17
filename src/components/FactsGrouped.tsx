'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, Calendar, FileText } from 'lucide-react'
import { BASE_PUBLICA_LABELS, BASE_PUBLICA_COLORS } from '@/lib/constants'
import { BasePublica } from '@prisma/client'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Fato {
  id: string
  titulo: string
  descricao?: string | null
  urlFonte?: string | null
  dataOcorrencia?: string | Date | null
  base: BasePublica | string
}

interface FactsGroupedProps {
  fatos: Fato[]
  className?: string
}

export function FactsGrouped({ fatos, className }: FactsGroupedProps) {
  // Agrupar fatos por base pública
  const fatosPorBase = fatos.reduce((acc, fato) => {
    const base = fato.base as BasePublica
    if (!acc[base]) {
      acc[base] = []
    }
    acc[base].push(fato)
    return acc
  }, {} as Record<BasePublica, Fato[]>)

  const bases = Object.keys(fatosPorBase) as BasePublica[]

  if (bases.length === 0) {
    return (
      <Card className={className}>
        <CardContent className="p-6 text-center text-muted-foreground">
          <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Nenhum fato encontrado para esta empresa</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Fatos e Ocorrências</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="w-full">
          {bases.map((base) => (
            <AccordionItem key={base} value={base}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className={`${BASE_PUBLICA_COLORS[base]} text-white`}
                  >
                    {BASE_PUBLICA_LABELS[base]}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    ({fatosPorBase[base].length} {fatosPorBase[base].length === 1 ? 'fato' : 'fatos'})
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  {fatosPorBase[base].map((fato) => (
                    <div 
                      key={fato.id} 
                      className="border rounded-lg p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm">{fato.titulo}</h4>
                        {fato.dataOcorrencia && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(fato.dataOcorrencia), 'dd/MM/yyyy', { locale: ptBR })}
                          </div>
                        )}
                      </div>
                      
                      {fato.descricao && (
                        <p className="text-sm text-muted-foreground">
                          {fato.descricao}
                        </p>
                      )}
                      
                      {fato.urlFonte && (
                        <a
                          href={fato.urlFonte}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Ver fonte
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
