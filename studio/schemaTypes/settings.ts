import { defineType, defineField } from 'sanity'

// Singleton: document ID "site-settings"
export const settings = defineType({
  name: 'settings',
  title: 'Réglages du site',
  type: 'document',
  fields: [
    defineField({ name: 'siteName', title: 'Nom du site', type: 'string' }),
    defineField({ name: 'siteDescription', title: 'Description du site', type: 'text', rows: 2 }),
    defineField({ name: 'affiliateUrl', title: 'Lien affilié par défaut', type: 'url' }),
    defineField({ name: 'homeSeoTitle', title: 'Accueil – titre SEO', type: 'string' }),
    defineField({ name: 'homeSeoDescription', title: 'Accueil – description SEO', type: 'text', rows: 2 }),
    defineField({ name: 'categoriesSeoTitle', title: 'Catégories – titre SEO', type: 'string' }),
    defineField({ name: 'categoriesSeoDescription', title: 'Catégories – description SEO', type: 'text', rows: 2 }),
    defineField({ name: 'regionsSeoTitle', title: 'Villes – titre SEO', type: 'string' }),
    defineField({ name: 'regionsSeoDescription', title: 'Villes – description SEO', type: 'text', rows: 2 }),
  ],
  preview: { prepare: () => ({ title: 'Réglages du site' }) },
})
