import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Contact } from './Contact'

describe('Contact', () => {
  it('renders the CTA headline and contact channels', () => {
    render(<Contact />)
    expect(screen.getByText(/LET'S BUILD/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/Quliyeva1o',
    )
  })

  it('copies the email to the clipboard on click and shows feedback', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockResolvedValue(undefined) } })
    render(<Contact />)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /copy email/i }))
    await waitFor(() => expect(screen.getByText(/copied/i)).toBeInTheDocument())
  })
})
