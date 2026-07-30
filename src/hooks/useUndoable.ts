import { useCallback, useState } from 'react'

interface UndoableState<T> {
  present: T
  past: T[]
  future: T[]
}

/** Estado com histórico de undo/redo.
 * O histórico vive dentro do próprio state (e não em refs) por dois motivos:
 * 1. `canUndo`/`canRedo` precisam disparar re-render quando mudam;
 * 2. mutar refs dentro do updater de `setState` é um efeito colateral — o StrictMode do React 18
 *    invoca o updater duas vezes em dev e duplicaria cada entrada do histórico. */
export function useUndoable<T>(initial: T) {
  const [history, setHistory] = useState<UndoableState<T>>({ present: initial, past: [], future: [] })

  const set = useCallback((value: T | ((prev: T) => T)) => {
    setHistory(({ present, past }) => {
      const next = typeof value === 'function' ? (value as (prev: T) => T)(present) : value
      if (Object.is(next, present)) return { present, past, future: [] }
      return { present: next, past: [...past, present], future: [] }
    })
  }, [])

  const undo = useCallback(() => {
    setHistory(state => {
      if (state.past.length === 0) return state
      const previous = state.past[state.past.length - 1]
      return { present: previous, past: state.past.slice(0, -1), future: [...state.future, state.present] }
    })
  }, [])

  const redo = useCallback(() => {
    setHistory(state => {
      if (state.future.length === 0) return state
      const next = state.future[state.future.length - 1]
      return { present: next, past: [...state.past, state.present], future: state.future.slice(0, -1) }
    })
  }, [])

  return {
    state: history.present,
    set,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  }
}
