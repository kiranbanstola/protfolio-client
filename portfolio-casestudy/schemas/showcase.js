import {defineType} from 'sanity'

export default defineType({
  name: 'showcase',
  title: 'Website Showcase',
  type: 'document',
  fields: [
    {
      name: 'showcasename',
      title: 'Showcase Name',
      type: 'string',
    },

    {
      name: 'order',
      title: 'Order of the Image',
      type: 'string',
    },

    {
      name: 'rotate',
      title: 'Rotate Image',
      type: 'string',
    },

    {
      name: 'image',
      title: 'Showcase Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],

  preview: {
    select: {
      media: 'image',

      title: 'showcasename',
      subtitle: 'order',
    },
  },
})
