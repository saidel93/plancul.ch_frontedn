import { defineType, defineField } from 'sanity'
import { blockContent } from './blockContent'

export const blog = defineType({
  name: 'blog',
  title: 'Article de blog',
  type: 'document',
  fields: [
    defineField({ name: 'titre', title: 'Titre', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug (URL)', type: 'slug', options: { source: 'titre' }, validation: (r) => r.required() }),
    defineField({ name: 'extrait', title: 'Extrait', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'imageUrl', title: 'URL d’image externe (optionnel)', type: 'url' }),
    defineField({ name: 'contenu', title: 'Contenu', type: 'blockContent' }),
    defineField({ name: 'datePublication', title: 'Date de publication', type: 'datetime' }),
    defineField({ name: 'publie', title: 'Publié', type: 'boolean', initialValue: false }),
    defineField({ name: 'seoTitle', title: 'Titre SEO', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'Description SEO', type: 'text', rows: 2 }),
  ],
  preview: { select: { title: 'titre', subtitle: 'datePublication', media: 'image' } },
})
