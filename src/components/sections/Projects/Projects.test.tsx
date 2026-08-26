import { render, screen } from '@testing-library/react'
import { Projects } from './Projects'
import { CursorProvider } from '@/components/ui/CustomCursor/CursorContext'

describe('Projects', () => {
  it('renders all four work categories with their numbers', () => {
    render(
      <CursorProvider>
        <Projects />
      </CursorProvider>,
    )
    expect(screen.getByText('AI-Powered Web Applications')).toBeInTheDocument()
    expect(screen.getByText('Customer Experience Platform')).toBeInTheDocument()
    expect(screen.getByText('Dynamic Web Application')).toBeInTheDocument()
    expect(screen.getByText('Corporate / Digital Solutions')).toBeInTheDocument()
    // "04" collides with the section eyebrow, so assert on the panel numbers via class scoping.
    const numbers = document.querySelectorAll('.number')
    expect(Array.from(numbers).map((el) => el.textContent)).toEqual(['01', '02', '03', '04'])
  })

  it('labels panels as work categories, not project names', () => {
    render(
      <CursorProvider>
        <Projects />
      </CursorProvider>,
    )
    expect(screen.getAllByText(/Based on/i).length).toBe(4)
  })
})
