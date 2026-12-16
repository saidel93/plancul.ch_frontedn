import type { StructureResolver } from 'sanity/structure'

// Singletons use fixed IDs that the website reads: site-settings, ui-texts
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenu')
    .items([
      S.listItem().title('Réglages du site').id('site-settings')
        .child(S.document().schemaType('settings').documentId('site-settings')),
      S.listItem().title('Textes de l’accueil').id('ui-texts')
        .child(S.document().schemaType('uiTexts').documentId('ui-texts')),
      S.divider(),
      S.documentTypeListItem('ville').title('Villes'),
      S.documentTypeListItem('categorie').title('Catégories'),
      S.documentTypeListItem('profile').title('Profils'),
      S.documentTypeListItem('blog').title('Blog'),
      S.divider(),
      S.documentTypeListItem('translations').title('Traductions'),
      S.documentTypeListItem('lead').title('Leads (emails)'),
    ])
