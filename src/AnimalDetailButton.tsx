import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Eye, PawPrint } from 'lucide-react'

type AnimalSummary = { name: string; cargo?: string; details: string; imageUrl: string | null }

export default function AnimalDetailButton({ animal }: { animal?: AnimalSummary }) {
  const tooltipId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [position, setPosition] = useState<{ left: number; top: number; width: number; above: boolean } | null>(null)
  const show = useCallback((button: HTMLButtonElement) => {
    if (!animal) return
    const bounds = button.getBoundingClientRect()
    const width = Math.min(310, window.innerWidth - 24)
    setPosition({ left: Math.max(12, Math.min(bounds.left, window.innerWidth - width - 12)), top: bounds.top > 270 ? bounds.top - 8 : bounds.bottom + 8, width, above: bounds.top > 270 })
  }, [animal])
  useEffect(() => {
    if (!pinned) return
    function close() { setPinned(false); setPosition(null) }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !buttonRef.current?.contains(event.target) && !popupRef.current?.contains(event.target)) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.stopPropagation(); close() }
    }
    function reposition() { if (buttonRef.current) show(buttonRef.current) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape, true)
    window.addEventListener('resize', reposition)
    window.addEventListener('scroll', reposition, true)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape, true)
      window.removeEventListener('resize', reposition)
      window.removeEventListener('scroll', reposition, true)
    }
  }, [pinned, show])
  return <>
    <button ref={buttonRef} type="button" className="button button-secondary charge-animal-detail" disabled={!animal}
      aria-pressed={pinned}
      aria-describedby={position ? tooltipId : undefined}
      onMouseEnter={(event) => show(event.currentTarget)} onMouseLeave={() => { if (!pinned) setPosition(null) }}
      onFocus={(event) => show(event.currentTarget)} onBlur={() => { if (!pinned) setPosition(null) }}
      onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); setPosition(null) } }}
      onClick={(event) => { if (pinned) { setPinned(false); setPosition(null) } else { setPinned(true); show(event.currentTarget) } }}><Eye size={16} />Ver detalle del animalito</button>
    {animal && position && createPortal(<div ref={popupRef} id={tooltipId} role="tooltip" className={`animal-quick-preview${pinned ? ' is-pinned' : ''}`}
      style={{ left: position.left, top: position.top, width: position.width, transform: position.above ? 'translateY(-100%)' : undefined }}>
      <div className="animal-quick-heading">
        {animal.imageUrl ? <img src={animal.imageUrl} alt={animal.name} /> : <span className="animal-quick-placeholder"><PawPrint size={26} /></span>}
        <div><strong>{animal.name}</strong><span>{animal.cargo || 'Voluntario'}</span></div>
      </div>
      <p className="animal-quick-label">Detalles</p><p className="animal-quick-details">{animal.details?.trim() || 'Este animalito aún no tiene detalles registrados.'}</p>
      <small>{pinned ? 'Haz clic fuera, en el botón o pulsa Escape para cerrar.' : 'Haz clic en el botón para mantener esta ventana abierta.'}</small>
    </div>, document.body)}
  </>
}
