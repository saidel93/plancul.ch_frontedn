import { defineType, defineField } from 'sanity'

export const profile = defineType({
  name: 'profile',
  title: 'Profil',
  type: 'document',
  groups: [
    { name: 'base', title: 'Infos', default: true },
    { name: 'media', title: 'Photos' },
    { name: 'seo', title: 'SEO' },
    { name: 'badges', title: 'Badges' },
  ],
  fields: [
    defineField({ name: 'nom', title: 'Prénom / pseudo', type: 'string', group: 'base', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug (URL)', type: 'slug', options: { source: 'nom' }, group: 'base', validation: (r) => r.required() }),
    defineField({ name: 'age', title: 'Âge', type: 'number', group: 'base', validation: (r) => r.required().min(18) }),
    defineField({ name: 'ville', title: 'Ville', type: 'reference', to: [{ type: 'ville' }], group: 'base' }),
    defineField({ name: 'categorie', title: 'Catégorie', type: 'reference', to: [{ type: 'categorie' }], group: 'base' }),
    defineField({ name: 'tagline', title: 'Accroche', type: 'string', group: 'base' }),
    defineField({ name: 'heroTitle', title: 'Titre de la fiche', type: 'string', group: 'base' }),
    defineField({ name: 'bio', title: 'Biographie', type: 'text', rows: 5, group: 'base' }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, group: 'base' }),
    defineField({ name: 'affiliateUrl', title: 'Lien affilié', type: 'url', group: 'base' }),
    defineField({ name: 'photo', title: 'Photo principale', type: 'image', options: { hotspot: true }, group: 'media' }),
    defineField({ name: 'photos', title: 'Galerie', type: 'array', of: [{ type: 'image', options: { hotspot: true } }], group: 'media' }),
    defineField({ name: 'seoTitle', title: 'Titre SEO', type: 'string', group: 'seo' }),
    defineField({ name: 'seoDescription', title: 'Description SEO', type: 'text', rows: 2, group: 'seo' }),
    defineField({
      name: 'verifie', title: 'Vérifications', type: 'object', group: 'badges',
      fields: [
        defineField({ name: 'photo', title: 'Photo vérifiée', type: 'boolean' }),
        defineField({ name: 'email', title: 'Email vérifié', type: 'boolean' }),
        defineField({ name: 'telephone', title: 'Téléphone vérifié', type: 'boolean' }),
        defineField({ name: 'premium', title: 'Premium', type: 'boolean' }),
      ],
    }),
    defineField({ name: 'online', title: 'En ligne', type: 'boolean', initialValue: false, group: 'badges' }),
    defineField({ name: 'vedette', title: 'Mise en avant (accueil)', type: 'boolean', initialValue: false, group: 'badges' }),
    defineField({ name: 'membreDepuis', title: 'Membre depuis', type: 'date', group: 'badges' }),
    defineField({ name: 'derniereActivite', title: 'Dernière activité', type: 'datetime', group: 'badges' }),
  ],
  preview: { select: { title: 'nom', subtitle: 'ville.nom', media: 'photo' } },
})
