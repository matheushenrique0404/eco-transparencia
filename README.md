# Eco Transparência

Sistema de consulta socioambiental consolidado que permite buscar informações de empresas em múltiplas bases públicas (IBAMA, ICMBio, MTE e Portal da Transparência) e exibir um score socioambiental baseado em dados consolidados.

## 🚀 Funcionalidades

- **Busca Unificada**: Consulte empresas por nome, CPF ou CNPJ
- **Score Socioambiental**: Pontuação de 0-100 baseada em dados consolidados
- **Bases Públicas**: IBAMA, ICMBio, MTE e Portal da Transparência
- **Exportação**: Relatórios em PDF e CSV
- **Compartilhamento**: Integração com redes sociais
- **Transparência Total**: Metodologia de escoragem transparente

## 🛠️ Stack Tecnológica

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **UI**: shadcn/ui, Lucide React
- **Backend**: Next.js API Routes, Server Actions
- **Banco de Dados**: PostgreSQL + Prisma ORM
- **Autenticação**: NextAuth.js (apenas admin)
- **Exportação**: @react-pdf/renderer
- **Validação**: Zod, cpf-cnpj-validator

## 📋 Pré-requisitos

- Node.js 18+ 
- PostgreSQL 14+
- npm ou yarn

## 🚀 Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd eco-transparencia-app
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` com suas configurações:
```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/eco_transparencia"
NEXTAUTH_SECRET="seu-secret-aqui"
NEXTAUTH_URL="http://localhost:3000"
ALLOWED_ORIGINS="http://localhost:3000,https://eco.vercel.app"
APP_BASE_URL="http://localhost:3000"
```

4. **Configure o banco de dados**
```bash
# Gerar cliente Prisma
npm run db:generate

# Executar migrações
npm run db:migrate

# Popular com dados de exemplo
npm run db:seed
```

5. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 14+)
│   ├── api/               # Rotas da API
│   ├── busca/             # Página de busca avançada
│   ├── resultados/        # Página de resultados
│   ├── entidade/[id]/     # Página da entidade
│   └── relatorios/        # Página de relatórios
├── components/            # Componentes React
│   ├── ui/               # Componentes shadcn/ui
│   ├── SearchForm.tsx    # Formulário de busca
│   ├── ScoreBadge.tsx    # Badge do score
│   ├── FactsGrouped.tsx  # Fatos agrupados
│   ├── ActionBar.tsx     # Barra de ações
│   └── MethodologyCard.tsx # Card de metodologia
├── adapters/             # Adaptadores para bases públicas
├── jobs/                 # Jobs ETL
├── lib/                  # Utilitários e configurações
├── services/             # Serviços de negócio
└── styles/              # Estilos e temas
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento
npm run build            # Build para produção
npm run start            # Inicia servidor de produção
npm run lint             # Executa linter

# Banco de dados
npm run db:generate      # Gera cliente Prisma
npm run db:migrate       # Executa migrações
npm run db:seed          # Popula banco com dados de exemplo
npm run db:studio        # Abre Prisma Studio

# ETL
npm run etl:run          # Executa job ETL
npm run etl:examples     # Cria dados de exemplo
```

## 🎯 Regras de Negócio

### RN001: Busca Case-Insensitive
- Busca por nome é case-insensitive e accent-insensitive
- Usa normalização com `unaccent` no PostgreSQL

### RN002: Validação de Identificadores
- Aceita CPF/CNPJ com ou sem pontuação
- Validação automática de formato e dígitos verificadores

### RN003: Score Pré-calculado
- Score é calculado no banco, não em tempo real
- Atualizado via jobs ETL ou API de rebuild

### RN004: Compartilhamento
- Suporte a Web Share API quando disponível
- Fallback para copiar link
- Integração com X, Facebook, Instagram, Bluesky e TikTok

## 🔍 API Endpoints

### Públicos
- `GET /api/busca` - Busca empresas
- `GET /api/empresa/[id]` - Dados de uma empresa
- `GET /api/export/pdf` - Exporta PDF
- `GET /api/export/csv` - Exporta CSV

### Admin
- `POST /api/admin/rebuild-score` - Recalcula score
- `GET /api/admin/consulta-logs` - Logs de consultas
- `GET /api/admin/export-logs` - Exporta logs
- `POST /api/admin/etl` - Executa job ETL

## 🎨 Temas e Cores

O sistema usa CSS variables para temas claro/escuro:

```css
:root {
  --eco-green: 34 139 34;        /* Verde principal */
  --eco-green-light: 46 160 67;  /* Verde claro */
  --eco-green-dark: 22 101 52;   /* Verde escuro */
  --eco-off-white: 248 250 252;  /* Off-white */
}
```

## 📊 Score Socioambiental

O score é calculado com base em:

- **IBAMA**: Licenças ambientais, multas e autuações
- **ICMBio**: Conformidade com unidades de conservação
- **MTE**: Regularidade trabalhista e previdenciária
- **Portal da Transparência**: Contratos e repasses públicos

**Faixas de Score:**
- 80-100: Excelente (verde)
- 60-79: Bom (azul)
- 40-59: Atenção (amarelo)
- 0-39: Crítico (vermelho)

## 🚀 Deploy na Vercel

1. **Conecte o repositório à Vercel**
2. **Configure as variáveis de ambiente**:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `ALLOWED_ORIGINS`
   - `APP_BASE_URL`

3. **Deploy automático**:
   - Push para `main` = deploy automático
   - Build command: `npm run build`
   - Output directory: `.next`

## 🧪 Testes

```bash
# Testes unitários (Vitest)
npm run test

# Testes E2E (Playwright)
npm run test:e2e

# Teste de smoke (busca "Empresa Demo")
npm run test:smoke
```

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte, entre em contato através de:
- Email: suporte@eco-transparencia.com
- Issues: [GitHub Issues](https://github.com/eco-transparencia/issues)

---

**Eco Transparência** - Dados públicos, transparência total 🌱