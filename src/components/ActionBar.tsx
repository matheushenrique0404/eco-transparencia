'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Eye, Download, Share2, FileText, FileSpreadsheet, ExternalLink } from 'lucide-react'
import { SHARE_PLATFORMS } from '@/lib/constants'

interface ActionBarProps {
  empresaId: string
  empresaNome: string
  className?: string
}

export function ActionBar({ empresaId, empresaNome, className }: ActionBarProps) {
  const [isExporting, setIsExporting] = useState(false)
  const [isSharing, setIsSharing] = useState(false)

  const handleExportPDF = async () => {
    setIsExporting(true)
    try {
      const response = await fetch(`/api/export/pdf?empresaId=${empresaId}`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${empresaNome}-relatorio.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Erro ao exportar PDF:', error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportCSV = async () => {
    setIsExporting(true)
    try {
      const response = await fetch(`/api/export/csv?empresaId=${empresaId}`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${empresaNome}-dados.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Erro ao exportar CSV:', error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleShare = async (platform: keyof typeof SHARE_PLATFORMS) => {
    const url = `${window.location.origin}/entidade/${empresaId}`
    const text = `Confira o score socioambiental da ${empresaNome} no Eco Transparência`
    
    setIsSharing(true)
    
    try {
      // Tentar usar Web Share API se disponível
      if (navigator.share) {
        await navigator.share({
          title: `Score Socioambiental - ${empresaNome}`,
          text,
          url
        })
        return
      }

      // Fallback para plataformas específicas
      const platformData = SHARE_PLATFORMS[platform]
      let shareUrl = platformData.url

      switch (platform) {
        case 'X':
          shareUrl += `?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
          break
        case 'FACEBOOK':
          shareUrl += `?u=${encodeURIComponent(url)}`
          break
        case 'BLUESKY':
          shareUrl += `?text=${encodeURIComponent(text + ' ' + url)}`
          break
        default:
          // Para outras plataformas, copiar link
          await navigator.clipboard.writeText(url)
          alert('Link copiado para a área de transferência!')
          return
      }

      window.open(shareUrl, '_blank', 'noopener,noreferrer')
    } catch (error) {
      console.error('Erro ao compartilhar:', error)
      // Fallback: copiar link
      try {
        await navigator.clipboard.writeText(url)
        alert('Link copiado para a área de transferência!')
      } catch (clipboardError) {
        console.error('Erro ao copiar link:', clipboardError)
      }
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {/* Botão Visualizar */}
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            Visualizar
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Detalhes da Empresa</DialogTitle>
            <DialogDescription>
              Informações completas sobre {empresaNome}
            </DialogDescription>
          </DialogHeader>
          <div className="p-4">
            <p className="text-sm text-muted-foreground">
              Modal de visualização detalhada será implementado aqui.
              Esta funcionalidade mostrará todas as informações da empresa
              em um formato expandido e organizado.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Botão Exportar */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" disabled={isExporting}>
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exportando...' : 'Exportar'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={handleExportPDF}>
            <FileText className="h-4 w-4 mr-2" />
            PDF
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleExportCSV}>
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            CSV
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Botão Compartilhar */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" disabled={isSharing}>
            <Share2 className="h-4 w-4 mr-2" />
            {isSharing ? 'Compartilhando...' : 'Compartilhar'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {Object.entries(SHARE_PLATFORMS).map(([key, platform]) => (
            <DropdownMenuItem 
              key={key} 
              onClick={() => handleShare(key as keyof typeof SHARE_PLATFORMS)}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {platform.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
