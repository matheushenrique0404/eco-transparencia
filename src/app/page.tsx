import { SearchForm } from '@/components/SearchForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Database, TrendingUp, Users } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-off-white to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-eco-green rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-eco-green">Eco Transparência</h1>
                <p className="text-sm text-muted-foreground">Sistema de consulta socioambiental</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="/busca" className="text-sm hover:text-eco-green transition-colors">
                Busca Avançada
              </a>
              <a href="/relatorios" className="text-sm hover:text-eco-green transition-colors">
                Relatórios
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-eco-dark mb-6">
            Consulte o Score Socioambiental
            <span className="block text-eco-green">de Qualquer Empresa</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Dados consolidados de múltiplas bases públicas para uma visão completa 
            da conformidade socioambiental das empresas.
          </p>
          
          {/* Search Form */}
          <div className="max-w-2xl mx-auto mb-12">
            <SearchForm />
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-eco-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="h-6 w-6 text-eco-green" />
                </div>
                <CardTitle className="text-lg">Bases Consolidadas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  IBAMA, ICMBio, MTE e Portal da Transparência em uma única consulta
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-eco-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-eco-green" />
                </div>
                <CardTitle className="text-lg">Score Inteligente</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Metodologia transparente que considera recência e gravidade das ocorrências
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-eco-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-eco-green" />
                </div>
                <CardTitle className="text-lg">Transparência Total</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Exporte relatórios e compartilhe informações de forma transparente
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold text-center mb-12">Como Funciona</h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-eco-green text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold mb-2">Digite os Dados</h4>
              <p className="text-sm text-muted-foreground">
                Nome, CPF ou CNPJ da empresa ou pessoa
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-eco-green text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold mb-2">Consulte as Bases</h4>
              <p className="text-sm text-muted-foreground">
                Sistema busca em todas as bases públicas automaticamente
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-eco-green text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold mb-2">Veja o Score</h4>
              <p className="text-sm text-muted-foreground">
                Score socioambiental calculado com base nos dados encontrados
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-eco-green text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-semibold mb-2">Exporte e Compartilhe</h4>
              <p className="text-sm text-muted-foreground">
                Gere relatórios em PDF/CSV e compartilhe nas redes sociais
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-eco-green rounded-full flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-eco-green">Eco Transparência</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Sistema de consulta socioambiental consolidado - Dados públicos, transparência total
          </p>
        </div>
      </footer>
    </div>
  )
}