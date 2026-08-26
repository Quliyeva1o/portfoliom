import { render, screen } from '@testing-library/react'
import { Skills } from './Skills'

describe('Skills', () => {
  it('renders every category label', () => {
    render(<Skills />)
    ;['Frontend', 'UI / Styling', 'State Management', 'Backend / Runtime', 'Data', 'API / Integration', 'Tools'].forEach(
      (label) => expect(screen.getByText(label)).toBeInTheDocument(),
    )
  })

  it('does not render any percentage or numeric skill level', () => {
    render(<Skills />)
    expect(screen.queryByText(/%/)).not.toBeInTheDocument()
  })
})
