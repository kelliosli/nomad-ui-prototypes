import { useEffect, useId, useRef, useState } from 'react'
import { LANGS, useI18n, type Lang } from '../i18n/context'

const NAMES: Record<Lang, string> = {
  ru: 'Русский',
  kk: 'Қазақша',
  en: 'English',
}

export function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="lang" ref={rootRef}>
      <button
        type="button"
        className="lang__btn"
        aria-label={t.header.langLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        data-testid="lang-button"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{t.meta.code}</span>
        <svg className={open ? 'is-open' : ''} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <ul className="lang__menu" id={listId} role="listbox" aria-label={t.header.langLabel} data-testid="lang-menu">
          {LANGS.map((id) => (
            <li key={id} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={id === lang}
                onClick={() => {
                  setLang(id)
                  setOpen(false)
                }}
              >
                {NAMES[id]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
