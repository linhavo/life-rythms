import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  children: React.ReactNode
}

export default function Modal({ open, onClose, children }: Props) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  return (
    <div
      className={`absolute inset-0 bg-black/70 rounded-[inherit] flex items-end z-10 transition-opacity duration-[250ms] ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className={`bg-[#1e1e1e] rounded-t-[20px] p-6 pb-8 w-full transition-transform duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? 'translate-y-0' : 'translate-y-5'
        }`}
      >
        {children}
      </div>
    </div>
  )
}
