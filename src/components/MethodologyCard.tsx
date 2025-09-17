'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface MethodologyCardProps {
  metodologia?: string | null
  className?: string
}

export function MethodologyCard({ metodologia, className }: MethodologyCardProps) {
  const defaultMetodologia = `O score socioambiental é calculado com base em dados consolidados de múltiplas bases públicas, incluindo:

• IBAMA: Licenças ambientais, multas e autuações
• ICMBio: Conformidade com unidades de conservação
• MTE: Regularidade trabalhista e previdenciária
• Portal da Transparência: Contratos e repasses públicos

A pontuação varia de 0 a 100, onde:
• 80-100: Excelente (verde)
• 60-79: Bom (azul)
• 40-59: Atenção (amarelo)
• 0-39: Crítico (vermelho)

O cálculo considera a recência, gravidade e frequência das ocorrências, priorizando informações mais recentes e penalizando infrações graves.`

  const metodologiaText = metodologia || defaultMetodologia

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="h-5 w-5" />
          Metodologia de Escoragem
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Badge variant="outline" className="text-xs">
                  ?
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>Entenda como o score socioambiental é calculado</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
        <CardDescription>
          Como calculamos o score socioambiental das empresas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="prose prose-sm max-w-none">
            {metodologiaText.split('\n').map((paragraph, index) => {
              if (paragraph.trim() === '') return null
              
              if (paragraph.startsWith('•')) {
                return (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-eco-green font-bold">•</span>
                    <span className="text-sm">{paragraph.substring(1).trim()}</span>
                  </div>
                )
              }
              
              if (paragraph.includes(':')) {
                const [label, value] = paragraph.split(':')
                return (
                  <div key={index} className="flex items-start gap-2">
                    <span className="font-medium text-sm">{label.trim()}:</span>
                    <span className="text-sm text-muted-foreground">{value.trim()}</span>
                  </div>
                )
              }
              
              return (
                <p key={index} className="text-sm leading-relaxed">
                  {paragraph}
                </p>
              )
            })}
          </div>
          
          <div className="pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              <strong>Última atualização:</strong> Os dados são atualizados diariamente a partir das bases públicas oficiais.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
