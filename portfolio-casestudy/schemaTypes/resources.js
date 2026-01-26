import {defineType} from 'sanity'

export default defineType({
  name: 'resources',
  title: 'Resources',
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
      name: 'downloads',
      title: 'Number of downloads',
      type: 'string',
    },

    {
      name: 'buttonlabel',
      title: 'Button Label',
      type: 'string',
    },

    {
      name: 'image',
      title: 'Resource Image',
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
