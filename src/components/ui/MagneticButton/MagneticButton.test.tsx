import { render, screen } from '@testing-library/react'
import { MagneticButton } from './MagneticButton'

describe('MagneticButton', () => {
  it('renders as a link when href is provided', () => {
    render(<MagneticButton as="a" href="mailto:test@example.com">Email</MagneticButton>)
    const link = screen.getByRole('link', { name: 'Email' })
    expect(link).toHaveAttribute('href', 'mailto:test@example.com')
  })

  it('renders as a button and fires onClick', () => {
    const onClick = jest.fn()
    render(<MagneticButton as="button" onClick={onClick}>Copy</MagneticButton>)
    screen.getByRole('button', { name: 'Copy' }).click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
