import { SearchForm } from '@/components/SearchForm'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Info } from 'lucide-react'
import Link from 'next/link'

export default function BuscaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                href="/" 
                className="flex items-center gap-2 text-muted-foreground hover:text-eco-green transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-eco-green rounded-full flex items-center justify-center">
                  <Search className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-eco-green">Busca Avançada</h1>
                  <p className="text-sm text-muted-foreground">Consulte empresas por múltiplos critérios</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Search Form */}
            <div className="lg:col-span-2">
              <SearchForm />
            </div>

            {/* Help Panel */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-5 w-5" />
                    Dicas de Busca
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Por Nome</h4>
                    <p className="text-sm text-muted-foreground">
                      Digite o nome da empresa. A busca é case-insensitive e tolerante a acentos.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sm mb-2">Por CPF</h4>
                    <p className="text-sm text-muted-foreground">
                      Digite o CPF com ou sem pontuação. O sistema valida automaticamente.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sm mb-2">Por CNPJ</h4>
                    <p className="text-sm text-muted-foreground">
                      Digite o CNPJ com ou sem pontuação. O sistema valida automaticamente.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Bases Consultadas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">IBAMA</span>
                    <Badge variant="secondary" className="text-base-ibama bg-base-ibama text-white">
                      Ambiental
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">ICMBio</span>
                    <Badge variant="secondary" className="text-base-icmbio bg-base-icmbio text-white">
                      Conservação
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">MTE</span>
                    <Badge variant="secondary" className="text-base-mte bg-base-mte text-white">
                      Trabalhista
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Portal da Transparência</span>
                    <Badge variant="secondary" className="text-base-portal bg-base-portal text-white">
                      Fiscal
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Score Socioambiental</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">80-100</span>
                    <Badge variant="secondary" className="text-score-excellent bg-score-excellent text-white">
                      Excelente
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">60-79</span>
                    <Badge variant="secondary" className="text-score-good bg-score-good text-white">
                      Bom
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">40-59</span>
                    <Badge variant="secondary" className="text-score-warning bg-score-warning text-white">
                      Atenção
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">0-39</span>
                    <Badge variant="secondary" className="text-score-poor bg-score-poor text-white">
                      Crítico
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
