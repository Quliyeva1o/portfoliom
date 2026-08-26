import { copyToClipboard } from './copyToClipboard'

describe('copyToClipboard', () => {
  it('resolves true when navigator.clipboard.writeText succeeds', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockResolvedValue(undefined) } })
    await expect(copyToClipboard('hello@example.com')).resolves.toBe(true)
  })

  it('resolves false when navigator.clipboard.writeText rejects', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockRejectedValue(new Error('denied')) } })
    document.execCommand = jest.fn().mockReturnValue(false)
    await expect(copyToClipboard('hello@example.com')).resolves.toBe(false)
  })
})
