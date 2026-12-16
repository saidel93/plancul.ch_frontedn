import { defineType, defineField } from 'sanity'

// Created by the website (/api/lead) when a visitor leaves an email before going to a partner site.
export const lead = defineType({
  name: 'lead',
  title: 'Lead',
  type: 'document',
  fields: [
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'profileName', title: 'Profil', type: 'string' }),
    defineField({ name: 'city', title: 'Ville', type: 'string' }),
    defineField({ name: 'country', title: 'Pays', type: 'string' }),
    defineField({ name: 'website', title: 'Site', type: 'string' }),
    defineField({ name: 'createdAt', title: 'Créé le', type: 'datetime' }),
  ],
  preview: { select: { title: 'email', subtitle: 'createdAt' } },
})
