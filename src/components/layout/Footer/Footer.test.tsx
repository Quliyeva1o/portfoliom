import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders name, role, location and the current year', () => {
    render(<Footer />)
    expect(screen.getByText('Rəna Quliyeva')).toBeInTheDocument()
    expect(screen.getByText('Front-End Developer')).toBeInTheDocument()
    expect(screen.getByText('Azerbaijan')).toBeInTheDocument()
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument()
  })

  it('links to GitHub and LinkedIn', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/Quliyeva1o',
    )
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/rənaquliyeva',
    )
  })
})
