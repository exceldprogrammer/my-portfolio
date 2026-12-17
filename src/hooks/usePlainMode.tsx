import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

interface PlainModeValue {
  plain: boolean
  toggle: () => void
}

const PlainModeContext = createContext<PlainModeValue>({ plain: false, toggle: () => {} })
const KEY = 'portfolio:plain'

export function PlainModeProvider({ children }: { children: ReactNode }) {
  const [plain, setPlain] = useState(() => {
    if (typeof window === 'undefined') return false
    const fromUrl = new URLSearchParams(window.location.search).get('plain')
    if (fromUrl !== null) return fromUrl !== '0'
    return localStorage.getItem(KEY) === '1'
  })

  useEffect(() => {
    document.documentElement.dataset.mode = plain ? 'plain' : 'theme'
    localStorage.setItem(KEY, plain ? '1' : '0')
  }, [plain])

  return (
    <PlainModeContext.Provider value={{ plain, toggle: () => setPlain((p) => !p) }}>
      {children}
    </PlainModeContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export const usePlainMode = () => useContext(PlainModeContext)
