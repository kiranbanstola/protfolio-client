import {defineType} from 'sanity'

export default defineType({
  name: 'playground',
  title: 'Playground',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Resource Name',
      type: 'string',
    },

    {
      name: 'link',
      title: 'Resource Link',
      type: 'string',
    },

    {
      name: 'image',
      title: 'Preview Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],

  preview: {
    select: {
      media: 'image',
      title: 'name',
      subtitle: 'downloads',
    },
  },
})
