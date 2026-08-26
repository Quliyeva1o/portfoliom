import { render, screen, fireEvent } from '@testing-library/react'
import { Navbar } from './Navbar'
import { CursorProvider } from '@/components/ui/CustomCursor/CursorContext'

describe('Navbar', () => {
  it('renders a link for every section', () => {
    render(
      <CursorProvider>
        <Navbar />
      </CursorProvider>,
    )
    ;['Home', 'About', 'Experience', 'Skills', 'Work', 'Education', 'Certifications', 'Contact'].forEach(
      (label) => {
        expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
      },
    )
  })

  it('opens the mobile menu on toggle click', () => {
    render(
      <CursorProvider>
        <Navbar />
      </CursorProvider>,
    )
    const toggle = screen.getByRole('button', { name: /menu/i })
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })
})
