import {defineType} from 'sanity'

export default defineType({
  name: 'blog',
  title: 'Blogs',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Blog Name',
      type: 'string',
    },

    {
      name: 'intro',
      title: 'Short Intro about Blog',
      type: 'string',
    },

    {
      name: 'link',
      title: 'Blog Link',
      type: 'string',
    },

    {
      name: 'readTime',
      title: 'Read Time for the Blog',
      type: 'string',
    },

    {
      name: 'publishedDate',
      title: 'Published Date of Blog',
      type: 'string',
    },

    {
      name: 'tag',
      title: 'Blog Tag',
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
