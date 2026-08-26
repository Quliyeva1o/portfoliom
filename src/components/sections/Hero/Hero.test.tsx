import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

jest.mock('next/dynamic', () => () => {
  const MockScene = () => null
  MockScene.displayName = 'MockHeroScene'
  return MockScene
})

describe('Hero', () => {
  it('renders the name, role and location', () => {
    render(<Hero />)
    expect(screen.getByText('QULİYEVA')).toBeInTheDocument()
    expect(screen.getByText('DEVELOPER')).toBeInTheDocument()
    expect(screen.getByText('Azerbaijan')).toBeInTheDocument()
  })

  it('has id="home" for nav-anchor targeting', () => {
    render(<Hero />)
    expect(document.getElementById('home')).toBeInTheDocument()
  })
})
