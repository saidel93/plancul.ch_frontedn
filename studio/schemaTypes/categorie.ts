import { defineType, defineField } from 'sanity'

export const categorie = defineType({
  name: 'categorie',
  title: 'Catégorie',
  type: 'document',
  fields: [
    defineField({ name: 'nom', title: 'Nom', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug (URL)', type: 'slug', options: { source: 'nom' }, validation: (r) => r.required() }),
    defineField({ name: 'emoji', title: 'Emoji', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'topContent', title: 'Texte SEO (haut de page)', type: 'text', rows: 6 }),
    defineField({ name: 'bottomContent', title: 'Texte SEO (bas de page)', type: 'text', rows: 6 }),
    defineField({ name: 'seoTitle', title: 'Titre SEO', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'Description SEO', type: 'text', rows: 2 }),
  ],
  preview: { select: { title: 'nom', subtitle: 'emoji' } },
})
