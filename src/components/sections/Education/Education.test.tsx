import { render, screen } from '@testing-library/react'
import { Education } from './Education'

describe('Education', () => {
  it('renders both CV education entries', () => {
    render(<Education />)
    expect(screen.getByText('Azerbaijan Technical University')).toBeInTheDocument()
    expect(screen.getByText('2021 – 2025')).toBeInTheDocument()
    expect(screen.getByText('Code Academy')).toBeInTheDocument()
    expect(screen.getByText('2023 – 2024')).toBeInTheDocument()
  })
})
