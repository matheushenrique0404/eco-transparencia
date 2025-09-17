'use client'

import { Badge } from '@/components/ui/badge'
import { SCORE_RANGES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface ScoreBadgeProps {
  score: number
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ScoreBadge({ 
  score, 
  showLabel = true, 
  size = 'md',
  className 
}: ScoreBadgeProps) {
  const getScoreRange = (score: number) => {
    if (score >= SCORE_RANGES.EXCELLENT.min) return SCORE_RANGES.EXCELLENT
    if (score >= SCORE_RANGES.GOOD.min) return SCORE_RANGES.GOOD
    if (score >= SCORE_RANGES.WARNING.min) return SCORE_RANGES.WARNING
    return SCORE_RANGES.POOR
  }

  const range = getScoreRange(score)
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Badge 
        variant="secondary" 
        className={cn(
          'font-semibold text-white',
          range.color,
          sizeClasses[size]
        )}
      >
        {score}/100
      </Badge>
      {showLabel && (
        <span className="text-sm text-muted-foreground">
          {range.label}
        </span>
      )}
    </div>
  )
}
