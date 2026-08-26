import { render, screen } from '@testing-library/react'
import { AI } from './AI'

describe('AI section', () => {
  it('renders the AI x Frontend heading and Openthic responsibilities', () => {
    render(<AI />)
    expect(screen.getByText('AI × FRONTEND')).toBeInTheDocument()
    expect(screen.getByText(/AI and analytics APIs/i)).toBeInTheDocument()
  })

  it('does not claim she is an AI/ML engineer', () => {
    render(<AI />)
    expect(screen.queryByText(/ML engineer/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/AI engineer/i)).not.toBeInTheDocument()
  })
})
