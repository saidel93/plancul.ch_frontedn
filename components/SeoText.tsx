import React from 'react'
import Link from 'next/link'

/**
 * Affiche un texte SEO écrit dans Sanity (topContent / bottomContent)
 * avec de vrais titres HTML et une mise en forme lisible.
 *
 * Repères à écrire dans Sanity (un par ligne) :
 *   # Titre          → grand titre (affiché en très grand, balisé H2 pour garder un seul H1 par page)
 *   ## Titre         → titre de section (H2)
 *   ### Sous-titre   → sous-section (H3)
 *   - élément        → liste à puces
 *   **gras**         → texte en gras
 *   [texte](/categories/relation-serieuse) → lien interne
 *   [texte](https://…) → lien externe (ouvre un nouvel onglet)
 *   Une ligne vide sépare deux blocs. Une ligne simple = un paragraphe.
 */

type Props = {
  text?: string | null
  style?: React.CSSProperties
}

const INLINE_SPLIT = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/

const TITLE_FONT = "'Playfair Display', serif"

function isSafeHref(href: string): boolean {
  return href.startsWith('/') || /^https?:\/\//.test(href) || href.startsWith('mailto:')
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  return text.split(INLINE_SPLIT).map((part, i) => {
    const key = `${keyPrefix}-${i}`

    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={key} style={{ color: 'white' }}>{bold[1]}</strong>

    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      const [, label, href] = link
      if (!isSafeHref(href)) return <React.Fragment key={key}>{label}</React.Fragment>
      const style: React.CSSProperties = {
        color: '#fb7185',
        textDecoration: 'underline',
        textUnderlineOffset: 3,
        fontWeight: 600,
      }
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
      <ul key={`ul-${id}`} style={{ paddingLeft: 24, margin: '0 0 20px' }}>
        {items.map((item, i) => (
          <li key={i} style={{ marginBottom: 8 }}>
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

    // ### → sous-titre (H3)
    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${id}`}
          style={{
            color: '#f1f5f9',
            fontFamily: TITLE_FONT,
            fontSize: '1.3rem',
            fontWeight: 700,
            lineHeight: 1.3,
            margin: '28px 0 10px',
          }}
        >
          {renderInline(line.slice(4), `h3-${id}`)}
        </h3>
      )
      return
    }

    // ## → titre de section (H2)
    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={`h2-${id}`}
          style={{
            color: 'white',
            fontFamily: TITLE_FONT,
            fontSize: '1.9rem',
            fontWeight: 700,
            lineHeight: 1.25,
            margin: '40px 0 14px',
          }}
        >
          {renderInline(line.slice(3), `h2-${id}`)}
        </h2>
      )
      return
    }

    // # → grand titre, affiché comme un H1 mais balisé H2 (un seul H1 par page : celui de la page)
    if (line.startsWith('# ')) {
      blocks.push(
        <h2
          key={`big-${id}`}
          style={{
            color: 'white',
            fontFamily: TITLE_FONT,
            fontSize: 'clamp(2rem, 4.5vw, 2.8rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            margin: '8px 0 20px',
          }}
        >
          {renderInline(line.slice(2), `big-${id}`)}
        </h2>
      )
      return
    }

    blocks.push(
      <p key={`p-${id}`} style={{ margin: '0 0 16px' }}>
        {renderInline(line, `p-${id}`)}
      </p>
    )
  })

  flushList()

  return (
    <div style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#cbd5e1', ...style }}>
      {blocks}
    </div>
  )
}
