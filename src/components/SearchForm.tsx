'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Search, HelpCircle } from 'lucide-react'
import { 
  normalizeCPF, 
  normalizeCNPJ, 
  validateCPF, 
  validateCNPJ, 
  maskCPF,
  maskCNPJ,
  normalizeForSearch
} from '@/lib/normalizers'
import { VALIDATION_RULES } from '@/lib/constants'

interface SearchFormProps {
  className?: string
}

export function SearchForm({ className }: SearchFormProps) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    cnpj: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    let processedValue = value

    // Aplicar máscaras
    if (field === 'cpf') {
      processedValue = maskCPF(value)
    } else if (field === 'cnpj') {
      processedValue = maskCNPJ(value)
    }

    setFormData(prev => ({ ...prev, [field]: processedValue }))
    
    // Limpar erro do campo
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Pelo menos um campo deve ser preenchido
    const hasAnyValue = Object.values(formData).some(value => value.trim().length > 0)
    if (!hasAnyValue) {
      newErrors.general = 'Preencha pelo menos um campo para buscar'
      return newErrors
    }

    // Validar CPF se preenchido
    if (formData.cpf.trim()) {
      const normalizedCPF = normalizeCPF(formData.cpf)
      if (!normalizedCPF || !validateCPF(formData.cpf)) {
        newErrors.cpf = 'CPF inválido'
      }
    }

    // Validar CNPJ se preenchido
    if (formData.cnpj.trim()) {
      const normalizedCNPJ = normalizeCNPJ(formData.cnpj)
      if (!normalizedCNPJ || !validateCNPJ(formData.cnpj)) {
        newErrors.cnpj = 'CNPJ inválido'
      }
    }

    // Validar nome se preenchido
    if (formData.nome.trim()) {
      if (formData.nome.trim().length < VALIDATION_RULES.MIN_SEARCH_LENGTH) {
        newErrors.nome = `Nome deve ter pelo menos ${VALIDATION_RULES.MIN_SEARCH_LENGTH} caracteres`
      }
    }

    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsLoading(true)
    setErrors({})

    try {
      // Preparar parâmetros de busca
      const searchParams = new URLSearchParams()
      
      if (formData.nome.trim()) {
        searchParams.set('nome', normalizeForSearch(formData.nome))
      }
      if (formData.cpf.trim()) {
        const normalizedCPF = normalizeCPF(formData.cpf)
        if (normalizedCPF) searchParams.set('cpf', normalizedCPF)
      }
      if (formData.cnpj.trim()) {
        const normalizedCNPJ = normalizeCNPJ(formData.cnpj)
        if (normalizedCNPJ) searchParams.set('cnpj', normalizedCNPJ)
      }

      // Fazer requisição para API de busca
      const response = await fetch(`/api/busca?${searchParams.toString()}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro na busca')
      }

      // Redirecionar baseado no resultado
      if (data.empresas && data.empresas.length > 1) {
        // Múltiplos resultados - página de resultados
        router.push(`/resultados?${searchParams.toString()}`)
      } else if (data.empresas && data.empresas.length === 1) {
        // Resultado único - página da entidade
        router.push(`/entidade/${data.empresas[0].id}`)
      } else {
        // Nenhum resultado
        setErrors({ general: 'Nenhuma empresa encontrada com os critérios informados' })
      }
    } catch (error) {
      console.error('Erro na busca:', error)
      setErrors({ general: 'Erro interno. Tente novamente.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Buscar Empresa
        </CardTitle>
        <CardDescription>
          Consulte informações socioambientais de empresas por nome, CPF ou CNPJ
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.general && (
            <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
              {errors.general}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="nome">Nome da Empresa</Label>
            <Input
              id="nome"
              type="text"
              placeholder="Digite o nome da empresa"
              value={formData.nome}
              onChange={(e) => handleInputChange('nome', e.target.value)}
              className={errors.nome ? 'border-destructive' : ''}
            />
            {errors.nome && (
              <p className="text-sm text-destructive">{errors.nome}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cpf" className="flex items-center gap-1">
                CPF
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Digite o CPF com ou sem pontuação</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </Label>
              <Input
                id="cpf"
                type="text"
                placeholder="000.000.000-00"
                value={formData.cpf}
                onChange={(e) => handleInputChange('cpf', e.target.value)}
                className={errors.cpf ? 'border-destructive' : ''}
                maxLength={14}
              />
              {errors.cpf && (
                <p className="text-sm text-destructive">{errors.cpf}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cnpj" className="flex items-center gap-1">
                CNPJ
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Digite o CNPJ com ou sem pontuação</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </Label>
              <Input
                id="cnpj"
                type="text"
                placeholder="00.000.000/0000-00"
                value={formData.cnpj}
                onChange={(e) => handleInputChange('cnpj', e.target.value)}
                className={errors.cnpj ? 'border-destructive' : ''}
                maxLength={18}
              />
              {errors.cnpj && (
                <p className="text-sm text-destructive">{errors.cnpj}</p>
              )}
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoading}
          >
            {isLoading ? 'Buscando...' : 'Buscar'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
