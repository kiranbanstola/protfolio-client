import {defineType} from 'sanity'

export default defineType({
  name: 'carousel',
  title: 'Carousel Image',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title Image',
      type: 'string',
    },

    {
      name: 'firstimage',
      title: 'Upper Image Section',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image',
              type: 'image',
            },
            {
              name: 'imagename',
              title: 'Image Name',
              type: 'string',
            },
          ],
        },
      ],
    },
    {
      name: 'secondimage',
      title: 'Down Image Section',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image',
              type: 'image',
            },
            {
              name: 'imagename',
              title: 'Image Name',
              type: 'string',
            },
          ],
        },
      ],
    },
  ],

  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})
