// @vitest-environment jsdom

import { MantineProvider } from '@mantine/core'
import { describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@/test-utils'
import { QuotaExhaustedCard } from './QuotaExhaustedCard'

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn(
    (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    })
  ),
})

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

describe('QuotaExhaustedCard', () => {
  test('supports image quota copy and neutral secondary actions without enabling an in-flight retry', () => {
    const onSwitchModel = vi.fn()
    const onRetry = vi.fn()
    render(
      <MantineProvider>
        <QuotaExhaustedCard
          kind="quota-exhausted"
          action="upgrade-plan"
          description="Image points are insufficient."
          secondaryActions={[
            { label: 'Switch model', onClick: onSwitchModel },
            { label: 'Retry', onClick: onRetry, loading: true },
          ]}
        />
      </MantineProvider>
    )

    expect(screen.getByText('Image points are insufficient.')).toBeTruthy()
    expect(screen.getAllByRole('button')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Switch model' }))
    expect(onSwitchModel).toHaveBeenCalledOnce()
    const retry = screen.getByRole('button', { name: 'Retry' })
    expect(retry.hasAttribute('disabled')).toBe(true)
    fireEvent.click(retry)
    expect(onRetry).not.toHaveBeenCalled()
  })

  test('renders a normal status card and dispatches the switch-model action', () => {
    const onSwitchModel = vi.fn()
    render(
      <MantineProvider>
        <QuotaExhaustedCard kind="quota-exhausted" action="upgrade-plan" onAction={onSwitchModel} />
      </MantineProvider>
    )

    expect(screen.getByRole('status')).toBeTruthy()
    expect(screen.queryByRole('alert')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Switch model' }))
    expect(onSwitchModel).toHaveBeenCalledOnce()
  })

  test('is a translucent glass fill whose background comes from classes, not inline styles', () => {
    render(
      <MantineProvider>
        <QuotaExhaustedCard kind="quota-exhausted" action="upgrade-plan" onAction={vi.fn()} />
      </MantineProvider>
    )
    const card = screen.getByRole('status')
    expect(card.classList).toContain('chatbox-glass-fill')
    expect(card.style.background).toBe('')
    expect(card.style.backgroundColor).toBe('')
  })

  test('keeps exhausted quota copy factual and offers a switch-model action', () => {
    const onSwitchModel = vi.fn()
    render(
      <MantineProvider>
        <QuotaExhaustedCard kind="quota-exhausted" action="buy-expansion-pack" onAction={onSwitchModel} />
      </MantineProvider>
    )

    expect(screen.getAllByText('Your points are used up')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Switch model' }))
    expect(onSwitchModel).toHaveBeenCalledOnce()
  })

  test('uses neutral copy for Free quota exhaustion', () => {
    render(
      <MantineProvider>
        <QuotaExhaustedCard kind="free-quota-exhausted" action="upgrade-plan" onAction={vi.fn()} />
      </MantineProvider>
    )

    expect(screen.getAllByText('Your points are used up')).toHaveLength(2)
  })

  test('explains Chatbox AI OCR quota exhaustion and opens OCR model settings', () => {
    const onConfigureOcr = vi.fn()
    render(
      <MantineProvider>
        <QuotaExhaustedCard
          kind="ocr-quota-exhausted"
          action="upgrade-plan"
          onAction={vi.fn()}
          onConfigureOcr={onConfigureOcr}
        />
      </MantineProvider>
    )

    expect(screen.getAllByText('Chatbox AI OCR points are used up')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'OCR model settings' }))
    expect(onConfigureOcr).toHaveBeenCalledOnce()
  })

  test('uses neutral copy for free Chatbox AI OCR quota exhaustion', () => {
    render(
      <MantineProvider>
        <QuotaExhaustedCard
          kind="free-ocr-quota-exhausted"
          action="upgrade-plan"
          onAction={vi.fn()}
          onConfigureOcr={vi.fn()}
        />
      </MantineProvider>
    )

    expect(screen.getAllByText('Chatbox AI OCR points are used up')).toHaveLength(2)
  })
})
