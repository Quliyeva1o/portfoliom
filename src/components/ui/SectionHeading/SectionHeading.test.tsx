import { render, screen } from '@testing-library/react'
import { SectionHeading } from './SectionHeading'

describe('SectionHeading', () => {
  it('renders the eyebrow and title', () => {
    render(<SectionHeading eyebrow="02" title="Experience" />)
    expect(screen.getByText('02')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
  })
})
