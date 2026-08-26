import { render, screen } from '@testing-library/react'
import { Experience } from './Experience'

describe('Experience', () => {
  it('renders all four employers with their taglines', () => {
    render(<Experience />)
    expect(screen.getByText('SIESCO')).toBeInTheDocument()
    expect(screen.getByText('OPENTHIC')).toBeInTheDocument()
    expect(screen.getByText('QMETER')).toBeInTheDocument()
    expect(screen.getByText('NMR Council of Trade Unions')).toBeInTheDocument()
  })

  it('renders the Qmeter phase progression', () => {
    render(<Experience />)
    expect(screen.getByText('Intern')).toBeInTheDocument()
    expect(screen.getByText('Full-time')).toBeInTheDocument()
    expect(screen.getByText('Hybrid')).toBeInTheDocument()
  })
})
