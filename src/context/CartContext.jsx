import { createContext, useContext, useReducer, useMemo, useState, useCallback } from 'react'

const CartContext = createContext(null)

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.id === action.item.id)
      if (existing) {
        return state.map((i) =>
          i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...state, { ...action.item, qty: 1 }]
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id)
    case 'INC':
      return state.map((i) => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i))
    case 'DEC':
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: Math.max(0, i.qty - 1) } : i))
        .filter((i) => i.qty > 0)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [])
  const [open, setOpen] = useState(false)

  const add = useCallback((item) => dispatch({ type: 'ADD', item }), [])
  const remove = useCallback((id) => dispatch({ type: 'REMOVE', id }), [])
  const inc = useCallback((id) => dispatch({ type: 'INC', id }), [])
  const dec = useCallback((id) => dispatch({ type: 'DEC', id }), [])
  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), [])

  const { subtotal, count } = useMemo(() => {
    return items.reduce(
      (acc, i) => {
        acc.subtotal += i.price * i.qty
        acc.count += i.qty
        return acc
      },
      { subtotal: 0, count: 0 }
    )
  }, [items])

  const value = useMemo(
    () => ({ items, subtotal, count, add, remove, inc, dec, clear, open, setOpen }),
    [items, subtotal, count, add, remove, inc, dec, clear, open]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
