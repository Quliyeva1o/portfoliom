import { render, screen } from '@testing-library/react'
import { Marquee } from './Marquee'

describe('Marquee', () => {
  it('renders every item at least once', () => {
    render(<Marquee items={['React.js', 'Next.js', 'TypeScript']} />)
    expect(screen.getAllByText('React.js').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Next.js').length).toBeGreaterThan(0)
    expect(screen.getAllByText('TypeScript').length).toBeGreaterThan(0)
  })
})
