import {defineField, defineType} from 'sanity'
import CustomPortableText from '../../src/components/CustomPortableText/CustomPortableText'

export default defineType({
  name: 'work',
  title: 'Work Experience Details',
  type: 'document',
  fields: [
    {
      name: 'order',
      title: 'Arrange Order',
      type: 'string',
    },

    {
      name: 'image',
      title: 'Company Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },

    {
      name: 'name',
      title: 'Company Name',
      type: 'string',
    },

    {
      name: 'role',
      title: 'Company Role',
      type: 'string',
    },

    {
      name: 'duration',
      title: 'Job Duration',
      type: 'string',
    },

    {
      name: 'link',
      title: 'Company link',
      type: 'string',
    },

    defineField({
      name: 'description',
      title: 'Job Description',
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
      media: 'image',
      title: 'name',
      subtitle: 'role',
    },
  },
})
