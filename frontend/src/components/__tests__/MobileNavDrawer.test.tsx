import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MobileNavDrawer from '../MobileNavDrawer'

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ user: null }),
}))

function renderDrawer() {
  const props = {
    activeCategory: 'generation' as const,
    onCategoryChange: vi.fn(),
    activeView: 'catalogue' as const,
    onViewChange: vi.fn(),
    onLoginClick: vi.fn(),
  }
  render(<MobileNavDrawer {...props} />)
  return props
}

describe('MobileNavDrawer', () => {
  it('is closed until the menu button is pressed', async () => {
    renderDrawer()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('switches view and closes when an item is chosen', async () => {
    const props = renderDrawer()
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    await userEvent.click(screen.getByRole('button', { name: /World Map/ }))

    expect(props.onViewChange).toHaveBeenCalledWith('worldmap')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('switches category from the catalogue section', async () => {
    const props = renderDrawer()
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    await userEvent.click(screen.getByRole('button', { name: /Storage/ }))

    expect(props.onViewChange).toHaveBeenCalledWith('catalogue')
    expect(props.onCategoryChange).toHaveBeenCalledWith('storage')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes with the close button without navigating', async () => {
    const props = renderDrawer()
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    await userEvent.click(screen.getByRole('button', { name: 'Close menu' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(props.onViewChange).not.toHaveBeenCalled()
  })

  it('hides the desktop collapse button', async () => {
    renderDrawer()
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.queryByRole('button', { name: 'Collapse sidebar' })).not.toBeInTheDocument()
  })
})
