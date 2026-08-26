import { render, screen } from '@testing-library/react'
import { Certifications } from './Certifications'

describe('Certifications', () => {
  it('renders all three CV certifications', () => {
    render(<Certifications />)
    expect(screen.getByText('IT Brains')).toBeInTheDocument()
    expect(screen.getByText('MIT Academy')).toBeInTheDocument()
    expect(screen.getByText('Code Academy')).toBeInTheDocument()
    expect(screen.getByText('Front-End Development Certificate and Diploma')).toBeInTheDocument()
  })
})
