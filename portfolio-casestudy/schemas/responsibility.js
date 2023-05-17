import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'responsibility',
  title: 'Responsibility',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
  ],
})
