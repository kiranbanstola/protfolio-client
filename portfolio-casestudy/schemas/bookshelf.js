import {defineType} from 'sanity'

export default defineType({
  name: 'bookshelf',
  title: 'Bookshelf',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Book Name',
      type: 'string',
    },
    {
      name: 'writer',
      title: 'Writer Name',
      type: 'string',
    },

    {
      name: 'link',
      title: 'Book Link',
      type: 'string',
    },

    // {
    //   name: 'status',
    //   title: 'Status Label',
    //   type: 'string',
    // },

    {
      name: 'image',
      title: 'Book Image',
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
      subtitle: 'writer',
    },
  },
})
