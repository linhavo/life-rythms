import { useReducer, useEffect } from 'react'
import type { Rhythm } from '../types/rhythm'
import { getPct } from '../utils/rhythmUtils'

const STORAGE_KEY = 'life-rhythms-data'

const INITIAL_ITEMS: Rhythm[] = [
  { id: 1, name: 'Zavolat babičce', rhythmDays: 180, lastDone: Date.now() - 177 * 86400000, dangerDays: 14, color: 0, section: 'Family' },
  { id: 2, name: 'Jet na výlet', rhythmDays: 30, lastDone: Date.now() - 25 * 86400000, dangerDays: 5, color: 1, section: 'Personal' },
  { id: 3, name: 'Spočítat finance', rhythmDays: 30, lastDone: Date.now() - 16 * 86400000, dangerDays: 7, color: 0, section: 'Work' },
  { id: 4, name: 'Cvičit', rhythmDays: 7, lastDone: Date.now() - 5 * 86400000, dangerDays: 2, color: 2, section: 'Health' },
  { id: 5, name: 'STK', rhythmDays: 730, lastDone: Date.now() - 36 * 86400000, dangerDays: 30, color: 3, section: 'Home' },
  { id: 6, name: 'Zalít kytky', rhythmDays: 7, lastDone: Date.now(), dangerDays: 1, color: 1, section: 'Home' },
]

interface State {
  items: Rhythm[]
  nextId: number
}

type Action =
  | { type: 'ADD'; item: Omit<Rhythm, 'id'> }
  | { type: 'UPDATE'; id: number; patch: Partial<Rhythm> }
  | { type: 'DELETE'; id: number }
  | { type: 'REFILL'; id: number }
  | { type: 'SET_LAST_DONE'; id: number; lastDone: number }
  | { type: 'LOAD'; state: State }

function load(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as State
  } catch {
    // ignore parse errors
  }
  return { items: INITIAL_ITEMS, nextId: 7 }
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOAD':
      return action.state
    case 'ADD':
      return {
        items: [...state.items, { ...action.item, id: state.nextId }],
        nextId: state.nextId + 1,
      }
    case 'UPDATE':
      return {
        ...state,
        items: state.items.map(i => i.id === action.id ? { ...i, ...action.patch } : i),
      }
    case 'DELETE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) }
    case 'REFILL':
      return {
        ...state,
        items: state.items.map(i => i.id === action.id ? { ...i, lastDone: Date.now() } : i),
      }
    case 'SET_LAST_DONE':
      return {
        ...state,
        items: state.items.map(i => i.id === action.id ? { ...i, lastDone: action.lastDone } : i),
      }
    default:
      return state
  }
}

export function useRhythms() {
  const [state, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  function getSorted(filter: string | null): Rhythm[] {
    const list = filter ? state.items.filter(i => i.section === filter) : [...state.items]
    return list.sort((a, b) => getPct(a) - getPct(b))
  }

  function addRhythm(item: Omit<Rhythm, 'id'>) {
    dispatch({ type: 'ADD', item })
  }

  function updateRhythm(id: number, patch: Partial<Rhythm>) {
    dispatch({ type: 'UPDATE', id, patch })
  }

  function deleteRhythm(id: number) {
    dispatch({ type: 'DELETE', id })
  }

  function refillRhythm(id: number) {
    dispatch({ type: 'REFILL', id })
  }

  function setLastDone(id: number, lastDone: number) {
    dispatch({ type: 'SET_LAST_DONE', id, lastDone })
  }

  function getItem(id: number): Rhythm | undefined {
    return state.items.find(i => i.id === id)
  }

  function getUsedSections(): string[] {
    return [...new Set(state.items.map(i => i.section).filter(Boolean))]
  }

  return {
    items: state.items,
    getSorted,
    addRhythm,
    updateRhythm,
    deleteRhythm,
    refillRhythm,
    setLastDone,
    getItem,
    getUsedSections,
  }
}
