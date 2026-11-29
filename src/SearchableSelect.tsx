import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'

type Option = { id: string; name: string }
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')

export default function SearchableSelect({ id, value, options, placeholder, onChange }: {
  id: string; value: string; options: Option[]; placeholder: string; onChange: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const selected = options.find((option) => option.id === value)
  const filtered = options.filter((option) => normalize(option.name).includes(normalize(query)))
  useEffect(() => { inputRef.current?.setCustomValidity(selected ? '' : 'Selecciona una opción de la lista.') }, [selected])
  useEffect(() => { if (open) listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }) }, [active, open])
  function choose(option: Option) { onChange(option.id); setOpen(false); setQuery(''); setActive(0) }
  return <div className="searchable-select">
    <div className="searchable-select-input">
      <input ref={inputRef} id={id} role="combobox" autoComplete="off" required
        aria-autocomplete="list" aria-expanded={open} aria-controls={`${id}-options`}
        aria-activedescendant={open && filtered[active] ? `${id}-option-${filtered[active].id}` : undefined}
        value={open ? query : selected?.name ?? ''} placeholder={selected?.name ?? placeholder}
        onFocus={() => { setQuery(''); setActive(0); setOpen(true) }}
        onClick={() => { if (!open) { setQuery(''); setActive(0); setOpen(true) } }}
        onChange={(event) => { setQuery(event.target.value); setActive(0); setOpen(true); onChange('') }}
        onBlur={() => { setOpen(false); setQuery('') }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            if (!open) { setOpen(true); setQuery(''); setActive(0) }
            else setActive((index) => Math.max(0, Math.min(filtered.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1))))
          } else if (event.key === 'Enter' && open) {
            event.preventDefault(); if (filtered[active]) choose(filtered[active])
          } else if (event.key === 'Escape' && open) {
            event.preventDefault(); event.stopPropagation(); setOpen(false); setQuery('')
          }
        }} />
      <ChevronDown size={17} aria-hidden="true" />
    </div>
    {open && <ul ref={listRef} id={`${id}-options`} className="searchable-select-options" role="listbox">
      {filtered.length ? filtered.map((option, index) => <li key={option.id} id={`${id}-option-${option.id}`}
        role="option" aria-selected={index === active} className={index === active ? 'is-active' : undefined}
        onMouseDown={(event) => event.preventDefault()} onClick={() => choose(option)} onMouseMove={() => setActive(index)}>
        <span>{option.name}</span>{option.id === value && <Check size={15} aria-hidden="true" />}
      </li>) : <li className="searchable-select-empty" role="presentation">No se encontraron coincidencias.</li>}
    </ul>}
  </div>
}
