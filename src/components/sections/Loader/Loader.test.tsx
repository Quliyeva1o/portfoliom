import { render, act } from '@testing-library/react'
import { Loader } from './Loader'

jest.useFakeTimers()

describe('Loader', () => {
  it('calls onComplete after the sequence finishes', () => {
    const onComplete = jest.fn()
    render(<Loader onComplete={onComplete} />)
    act(() => {
      jest.advanceTimersByTime(1500)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})
