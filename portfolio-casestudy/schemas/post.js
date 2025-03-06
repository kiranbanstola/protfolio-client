import {defineField, defineType} from 'sanity'
import CustomPortableText from '../../src/components/CustomPortableText/CustomPortableText.jsx'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    {
      name: 'id',
      title: 'ID',
      type: 'string',
    },

    {
      name: 'isfeatured',
      title: 'Is the project Featured?',
      type: 'boolean',
    },

    {
      name: 'featuredorder',
      title: 'Give the Number based on the priority',
      type: 'string',
    },

    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },

    {
      name: 'projectLink',
      title: 'Project Link',
      type: 'string',
    },

    {
      name: 'buttonlabel',
      title: 'Button Label',
      type: 'string',
    },

    {
      name: 'keywords',
      title: 'Keywords',
      type: 'string',
    },

    {
      name: 'isNDA',
      title: 'Is the Case Study NDA',
      type: 'boolean',
    },

    {
      name: 'password',
      title: 'Password for Casestudy Details',
      type: 'string',
    },

    //Project Intro
    defineField({
      name: 'project',
      title: 'Project Meta Data',
      type: 'object',
      fields: [
        {
          name: 'logoImage',
          title: 'Logo Image h-[40px]',
          type: 'image',
        },
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'role',
          title: 'Role [Lead UI Designer]',
          type: 'string',
        },
        {
          name: 'duration',
          title: 'Duration (Mar, 2020 - Jan, 2021)',
          type: 'string',
        },
        {
          name: 'summary',
          title: 'Summary (Max 20 words)',
          type: 'string',
        },
        {
          name: 'mainImage',
          title: 'Card Image (1900*1500px)',
          type: 'image',
          options: {
            hotspot: true,
          },
        },
        {
          name: 'featuredImage',
          title: 'Featured Image in the ration of 21:9',
          type: 'image',
          options: {
            hotspot: true,
          },
        },
        {
          name: 'teamdescription',
          title: 'Team Description (2 Mobile dev, 1 Backend dev, 1 QA)',
          type: 'string',
        },
      ],
    }),

    //Meta Details
    defineField({
      name: 'projectintro',
      title: 'Project Intro',
      type: 'object',
      fields: [
        {
          name: 'overview',
          title: 'Overview',
          type: 'array',

          of: [
            {
              type: 'block',
              styles: [
                {title: 'Title', value: 'sectiontitle'},
                {title: 'Heading', value: 'sectionheading'},
                {title: 'Sub Heading', value: 'sectionsubheading'},
                {title: 'Tagline', value: 'sectiontagline'},
                {title: 'Body', value: 'sectionbody'},
                {title: 'Highlight', value: 'texthighlight'},
                {title: 'Img Caption', value: 'imagecaption'},
              ],
              components: {
                input: CustomPortableText,
              },
            },
            {
              type: 'image',
            },
          ],
        },
      ],
    }),

    //Project Link
    defineField({
      name: 'projectlink',
      title: 'Project Links',
      type: 'object',
      fields: [
        {
          name: 'wlink',
          title: 'Website Link',
          type: 'string',
        },
        {
          name: 'alink',
          title: 'Android Link',
          type: 'string',
        },
        {
          name: 'ilink',
          title: 'iOS Link',
          type: 'string',
        },
      ],
    }),

    //Casestudy Details
    defineField({
      name: 'detail',
      title: 'Case Study Detail',
      type: 'object',
      fields: [
        {
          name: 'overview',
          title: 'Overview',
          type: 'array',

          of: [
            {
              type: 'block',
              styles: [
                {title: 'Title', value: 'sectiontitle'},
                {title: 'Heading', value: 'sectionheading'},
                {title: 'Sub Heading', value: 'sectionsubheading'},
                {title: 'Tagline', value: 'sectiontagline'},
                {title: 'Body', value: 'sectionbody'},
                {title: 'Highlight', value: 'texthighlight'},
                {title: 'Img Caption', value: 'imagecaption'},
              ],
              components: {
                input: CustomPortableText,
              },
            },
            {
              type: 'image',
            },
          ],
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: 'project.title',
      media: 'project.logoImage',
      subtitle: 'featuredorder',
    },
  },
})
