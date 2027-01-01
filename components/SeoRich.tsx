import React from 'react'
import Link from 'next/link'
import { PortableText, type PortableTextComponents } from '@portabletext/react'

/**
 * Affiche le texte SEO écrit dans l'éditeur riche de Sanity (topBlocks / bottomBlocks).
 *   H1 → grand titre (balisé H2 : la page garde un seul H1, celui de son nom)
 *   H2 → titre de section
 *   H3 → sous-titre
 *   Liens internes (/…) et externes (https://…) via le bouton lien de Sanity.
 */

const TITLE_FONT = "'Playfair Display', serif"

const linkStyle: React.CSSProperties = {
  color: '#fb7185',
  textDecoration: 'underline',
  textUnderlineOffset: 3,
  fontWeight: 600,
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p style={{ margin: '0 0 16px' }}>{children}</p>,
    h1: ({ children }) => (
      <h2
        style={{
          color: 'white',
          fontFamily: TITLE_FONT,
          fontSize: 'clamp(2rem, 4.5vw, 2.8rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          margin: '8px 0 20px',
        }}
      >
        {children}
      </h2>
    ),
    h2: ({ children }) => (
      <h2
        style={{
          color: 'white',
          fontFamily: TITLE_FONT,
          fontSize: '1.9rem',
          fontWeight: 700,
          lineHeight: 1.25,
          margin: '40px 0 14px',
        }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        style={{
          color: '#f1f5f9',
          fontFamily: TITLE_FONT,
          fontSize: '1.3rem',
          fontWeight: 700,
          lineHeight: 1.3,
          margin: '28px 0 10px',
        }}
      >
        {children}
      </h3>
    ),
  },
  list: {
    bullet: ({ children }) => <ul style={{ paddingLeft: 24, margin: '0 0 20px' }}>{children}</ul>,
    number: ({ children }) => <ol style={{ paddingLeft: 24, margin: '0 0 20px' }}>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li style={{ marginBottom: 8 }}>{children}</li>,
    number: ({ children }) => <li style={{ marginBottom: 8 }}>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong style={{ color: 'white' }}>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => {
      const href: string = value?.href || '#'
      if (href.startsWith('/')) {
        return (
          <Link href={href} style={linkStyle}>
            {children}
          </Link>
        )
      }
      const external = /^https?:\/\//.test(href)
      return (
        <a
          href={href}
          style={linkStyle}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      )
    },
  },
}

export default function SeoRich({
  value,
  style,
}: {
  value?: any[] | null
  style?: React.CSSProperties
}) {
  if (!value || !value.length) return null
  return (
    <div style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#cbd5e1', ...style }}>
      <PortableText value={value} components={components} />
    </div>
  )
}
