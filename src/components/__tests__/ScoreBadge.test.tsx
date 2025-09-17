import { render, screen } from '@testing-library/react'
import { ScoreBadge } from '../ScoreBadge'

describe('ScoreBadge', () => {
  it('renders score correctly', () => {
    render(<ScoreBadge score={75} />)
    
    expect(screen.getByText('75/100')).toBeInTheDocument()
    expect(screen.getByText('Bom')).toBeInTheDocument()
  })

  it('shows correct label for different scores', () => {
    const { rerender } = render(<ScoreBadge score={95} />)
    expect(screen.getByText('Excelente')).toBeInTheDocument()

    rerender(<ScoreBadge score={65} />)
    expect(screen.getByText('Bom')).toBeInTheDocument()

    rerender(<ScoreBadge score={45} />)
    expect(screen.getByText('Atenção')).toBeInTheDocument()

    rerender(<ScoreBadge score={25} />)
    expect(screen.getByText('Crítico')).toBeInTheDocument()
  })

  it('hides label when showLabel is false', () => {
    render(<ScoreBadge score={75} showLabel={false} />)
    
    expect(screen.getByText('75/100')).toBeInTheDocument()
    expect(screen.queryByText('Bom')).not.toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<ScoreBadge score={75} className="custom-class" />)
    
    const container = screen.getByText('75/100').closest('div')
    expect(container).toHaveClass('custom-class')
  })
})
