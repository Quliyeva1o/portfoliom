import { render } from '@testing-library/react'
import { CustomCursor } from './CustomCursor'
import { CursorProvider } from './CursorContext'

describe('CustomCursor', () => {
  it('renders nothing when the viewport matches the mobile media query', () => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes('768px'),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }))
    const { container } = render(
      <CursorProvider>
        <CustomCursor />
      </CursorProvider>,
    )
    expect(container).toBeEmptyDOMElement()
  })
})
