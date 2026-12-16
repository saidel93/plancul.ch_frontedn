import { defineType, defineField } from 'sanity'

// Singleton: document ID "ui-texts"
export const uiTexts = defineType({
  name: 'uiTexts',
  title: 'Textes de l’accueil',
  type: 'document',
  fields: [
    defineField({ name: 'homeSubtitle', title: 'Sous-titre de l’accueil', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Textes de l’accueil' }) },
})
