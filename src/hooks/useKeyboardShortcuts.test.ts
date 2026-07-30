import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultBindings, formatKeyEvent, useKeyboardShortcuts } from './useKeyboardShortcuts'

function press(init: KeyboardEventInit & { key: string }, target: EventTarget = window) {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

function makeHandlers() {
  return {
    onPalette: vi.fn(),
    onNavigate: vi.fn(),
    onToggleTheme: vi.fn(),
    onHelp: vi.fn(),
  }
}

describe('formatKeyEvent', () => {
  it('normaliza ctrl e meta para o mesmo token "mod"', () => {
    expect(formatKeyEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))).toBe('mod+k')
    expect(formatKeyEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))).toBe('mod+k')
  })

  it('inclui shift e alt na ordem canônica', () => {
    const combo = formatKeyEvent(new KeyboardEvent('keydown', { key: 'p', ctrlKey: true, shiftKey: true, altKey: true }))
    expect(combo).toBe('mod+shift+alt+p')
  })

  it('não emite a própria tecla modificadora como sufixo', () => {
    expect(formatKeyEvent(new KeyboardEvent('keydown', { key: 'Shift', shiftKey: true }))).toBe('')
  })

  it('minúsculas independente do estado do shift', () => {
    expect(formatKeyEvent(new KeyboardEvent('keydown', { key: 'T', shiftKey: true }))).toBe('shift+t')
  })
})

describe('defaultBindings', () => {
  it('tem uma ação única por atalho', () => {
    const actions = defaultBindings.map(b => b.action)
    expect(new Set(actions).size).toBe(actions.length)
  })
})

describe('useKeyboardShortcuts', () => {
  beforeEach(() => localStorage.clear())

  it('abre a paleta com mod+k e previne o default do navegador', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))

    const event = press({ key: 'k', ctrlKey: true })

    expect(handlers.onPalette).toHaveBeenCalledTimes(1)
    expect(event.defaultPrevented).toBe(true)
  })

  it('alterna o tema com shift+t', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))
    press({ key: 't', shiftKey: true })
    expect(handlers.onToggleTheme).toHaveBeenCalledTimes(1)
  })

  it('abre a ajuda com ?', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))
    press({ key: '?' })
    expect(handlers.onHelp).toHaveBeenCalledTimes(1)
  })

  it('navega com a sequência g depois p', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))

    press({ key: 'g' })
    press({ key: 'p' })

    expect(handlers.onNavigate).toHaveBeenCalledWith('pipelines')
  })

  it('cada letra da sequência mapeia para o seu módulo', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))
    for (const [letter, module] of [['o', 'overview'], ['t', 'tickets'], ['s', 'settings']] as const) {
      press({ key: 'g' })
      press({ key: letter })
      expect(handlers.onNavigate).toHaveBeenCalledWith(module)
    }
  })

  it('uma letra desconhecida após g não navega', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))
    press({ key: 'g' })
    press({ key: 'z' })
    expect(handlers.onNavigate).not.toHaveBeenCalled()
  })

  it('ignora atalhos enquanto o usuário digita em um campo', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))
    const input = document.createElement('input')
    document.body.appendChild(input)

    press({ key: 't', shiftKey: true }, input)
    press({ key: '?' }, input)

    expect(handlers.onToggleTheme).not.toHaveBeenCalled()
    expect(handlers.onHelp).not.toHaveBeenCalled()
    input.remove()
  })

  it('a paleta continua acessível mesmo com foco em um campo', () => {
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))
    const input = document.createElement('input')
    document.body.appendChild(input)

    press({ key: 'k', ctrlKey: true }, input)

    expect(handlers.onPalette).toHaveBeenCalledTimes(1)
    input.remove()
  })

  it('desliga o listener ao desmontar', () => {
    const handlers = makeHandlers()
    const { unmount } = renderHook(() => useKeyboardShortcuts(handlers))
    unmount()
    press({ key: 'k', ctrlKey: true })
    expect(handlers.onPalette).not.toHaveBeenCalled()
  })

  it('respeita atalhos personalizados persistidos', () => {
    localStorage.setItem('opsphere-shortcut-bindings', JSON.stringify(
      defaultBindings.map(b => b.action === 'palette' ? { ...b, keys: 'mod+j' } : b),
    ))
    const handlers = makeHandlers()
    renderHook(() => useKeyboardShortcuts(handlers))

    press({ key: 'j', ctrlKey: true })
    expect(handlers.onPalette).toHaveBeenCalledTimes(1)

    press({ key: 'k', ctrlKey: true })
    expect(handlers.onPalette).toHaveBeenCalledTimes(1)
  })
})
