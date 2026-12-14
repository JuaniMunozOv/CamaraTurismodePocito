import { useEffect, useRef } from 'react'

type Props = {
  label: string
  value: string
  onChange: (html: string) => void
  placeholder?: string
  minHeight?: string
}

const FONT_OPTIONS = [
  { label: 'Mulish', value: 'Mulish, sans-serif' },
  { label: 'Fraunces', value: 'Fraunces, serif' },
  { label: 'Playfair Display', value: '"Playfair Display", serif' },
  { label: 'Cormorant', value: '"Cormorant Garamond", serif' },
  { label: 'Lora', value: 'Lora, serif' },
  { label: 'Merriweather', value: 'Merriweather, serif' },
  { label: 'Source Serif', value: '"Source Serif 4", serif' },
  { label: 'Outfit', value: 'Outfit, sans-serif' },
  { label: 'DM Sans', value: '"DM Sans", sans-serif' },
  { label: 'Caveat (mano)', value: 'Caveat, cursive' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
] as const

function run(cmd: string, value?: string) {
  document.execCommand(cmd, false, value)
}

/** Aplica font-family con span (más fiable que fontName del navegador) */
function applyFontFamily(fontFamily: string) {
  const sel = window.getSelection()
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
    // Sin selección: inserta un span para seguir escribiendo con esa fuente
    run('insertHTML', `<span style="font-family: ${fontFamily}">&#8203;</span>`)
    return
  }
  const range = sel.getRangeAt(0)
  const span = document.createElement('span')
  span.style.fontFamily = fontFamily
  span.appendChild(range.extractContents())
  range.insertNode(span)
  sel.removeAllRanges()
  const after = document.createRange()
  after.selectNodeContents(span)
  after.collapse(false)
  sel.addRange(after)
}

export function RichTextEditor({
  label,
  value,
  onChange,
  placeholder = 'Escribí aquí…',
  minHeight = '8rem',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (el.innerHTML !== value) {
      el.innerHTML = value || ''
    }
  }, [value])

  function emit() {
    onChange(ref.current?.innerHTML ?? '')
  }

  function addLink() {
    const url = window.prompt('Pegá la URL del enlace (https://…)')
    if (!url) return
    const href = /^https?:\/\//i.test(url) ? url : `https://${url}`
    ref.current?.focus()
    run('createLink', href)
    const anchors = ref.current?.querySelectorAll('a[href]')
    anchors?.forEach((a) => {
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noopener noreferrer')
    })
    emit()
  }

  const btn =
    'rounded border border-ink/15 bg-white px-2 py-1 text-xs font-semibold text-ink hover:bg-sand disabled:opacity-40'

  return (
    <div className="block text-sm font-semibold text-ink">
      <span>{label}</span>
      <div className="mt-1 overflow-hidden rounded-lg border border-ink/15 bg-sand/40">
        <div className="flex flex-wrap gap-1 border-b border-ink/10 bg-white/80 p-2">
          <button type="button" className={btn} title="Negrita" onClick={() => { run('bold'); emit() }}>
            <strong>B</strong>
          </button>
          <button type="button" className={btn} title="Cursiva" onClick={() => { run('italic'); emit() }}>
            <em>I</em>
          </button>
          <button type="button" className={btn} title="Subrayado" onClick={() => { run('underline'); emit() }}>
            <span className="underline">U</span>
          </button>
          <button type="button" className={btn} title="Enlace" onClick={addLink}>
            Link
          </button>
          <select
            className={`${btn} max-w-[8rem]`}
            defaultValue=""
            title="Estilo de párrafo"
            onChange={(e) => {
              const v = e.target.value
              if (!v) return
              ref.current?.focus()
              run('formatBlock', v)
              e.target.value = ''
              emit()
            }}
          >
            <option value="" disabled>
              Estilo
            </option>
            <option value="p">Párrafo</option>
            <option value="h2">Título</option>
            <option value="h3">Subtítulo</option>
            <option value="blockquote">Cita</option>
          </select>
          <select
            className={`${btn} max-w-[10rem]`}
            defaultValue=""
            title="Fuente"
            onChange={(e) => {
              const v = e.target.value
              if (!v) return
              ref.current?.focus()
              applyFontFamily(v)
              e.target.value = ''
              emit()
            }}
          >
            <option value="" disabled>
              Fuente
            </option>
            {FONT_OPTIONS.map((f) => (
              <option key={f.label} value={f.value} style={{ fontFamily: f.value }}>
                {f.label}
              </option>
            ))}
          </select>
          <select
            className={`${btn} max-w-[6rem]`}
            defaultValue=""
            title="Tamaño"
            onChange={(e) => {
              const v = e.target.value
              if (!v) return
              ref.current?.focus()
              run('fontSize', v)
              e.target.value = ''
              emit()
            }}
          >
            <option value="" disabled>
              Tamaño
            </option>
            <option value="2">Chico</option>
            <option value="3">Normal</option>
            <option value="5">Grande</option>
            <option value="6">Muy grande</option>
          </select>
          <button
            type="button"
            className={btn}
            title="Quitar formato"
            onClick={() => {
              run('removeFormat')
              emit()
            }}
          >
            Limpiar
          </button>
        </div>
        <div
          ref={ref}
          role="textbox"
          aria-label={label}
          contentEditable
          suppressContentEditableWarning
          data-placeholder={placeholder}
          className="novedad-editor max-w-none px-3 py-2 font-normal text-ink outline-none focus:bg-white"
          style={{ minHeight }}
          onInput={emit}
          onBlur={emit}
        />
      </div>
      <p className="mt-1 text-xs font-normal text-muted">
        Tip: seleccioná el texto y después elegí fuente / estilo.
      </p>
    </div>
  )
}
