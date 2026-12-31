import React from 'react'
import Link from 'next/link'

/**
 * Affiche un texte SEO écrit dans Sanity (topContent / bottomContent)
 * avec de vrais titres HTML.
 *
 * Repères à écrire dans Sanity (un par ligne) :
 *   ## Titre        → H2 (titre de section)
 *   ### Sous-titre  → H3 (sous-section)
 *   # Titre         → traité comme H2 (le H1 est réservé au titre de la page)
 *   - élément       → liste à puces
 *   **gras**        → texte en gras
 *   [texte](/categories/escort) → lien interne ou https://… externe
 *   Une ligne vide sépare deux blocs. Une ligne simple = un paragraphe.
 *
 * Un texte sans repères reste affiché comme avant (un paragraphe par ligne).
 */

type Props = {
  text?: string | null
  style?: React.CSSProperties
}

const INLINE_SPLIT = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/

function isSafeHref(href: string): boolean {
  return href.startsWith('/') || /^https?:\/\//.test(href) || href.startsWith('mailto:')
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  return text.split(INLINE_SPLIT).map((part, i) => {
    const key = `${keyPrefix}-${i}`

    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={key}>{bold[1]}</strong>

    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      const [, label, href] = link
      if (!isSafeHref(href)) return <React.Fragment key={key}>{label}</React.Fragment>
      const style: React.CSSProperties = { color: '#fb7185', textDecoration: 'underline' }
      if (href.startsWith('/')) {
        return (
          <Link key={key} href={href} style={style}>
            {label}
          </Link>
        )
      }
      return (
        <a key={key} href={href} style={style} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      )
    }

    return <React.Fragment key={key}>{part}</React.Fragment>
  })
}

export default function SeoText({ text, style }: Props) {
  if (!text || !text.trim()) return null

  const lines = text.replace(/\r\n/g, '\n').split('\n')
  const blocks: React.ReactNode[] = []
  let listItems: string[] = []
  let counter = 0

  const flushList = () => {
    if (!listItems.length) return
    const items = listItems
    const id = counter++
    listItems = []
    blocks.push(
      <ul key={`ul-${id}`} style={{ paddingLeft: 22, margin: '0 0 18px' }}>
        {items.map((item, i) => (
          <li key={i} style={{ marginBottom: 6 }}>
            {renderInline(item, `li-${id}-${i}`)}
          </li>
        ))}
      </ul>
    )
  }

  lines.forEach((raw) => {
    const line = raw.trim()
    const id = counter++

    if (!line) {
      flushList()
      return
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2).trim())
      return
    }

    flushList()

    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${id}`}
          style={{ color: '#f1f5f9', fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.35, margin: '24px 0 10px' }}
        >
          {renderInline(line.slice(4), `h3-${id}`)}
        </h3>
      )
      return
    }

    if (line.startsWith('## ') || line.startsWith('# ')) {
      const content = line.startsWith('## ') ? line.slice(3) : line.slice(2)
      blocks.push(
        <h2
          key={`h2-${id}`}
          style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.3, margin: '32px 0 12px' }}
        >
          {renderInline(content, `h2-${id}`)}
        </h2>
      )
      return
    }

    blocks.push(
      <p key={`p-${id}`} style={{ margin: '0 0 14px' }}>
        {renderInline(line, `p-${id}`)}
      </p>
    )
  })

  flushList()

  return (
    <div style={{ fontSize: '1rem', lineHeight: 1.8, color: '#cbd5e1', ...style }}>
      {blocks}
    </div>
  )
}
