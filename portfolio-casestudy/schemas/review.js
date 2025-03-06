import {defineField, defineType} from 'sanity'
import CustomPortableText from '../../src/components/CustomPortableText/CustomPortableText'

export default defineType({
  name: 'review',
  title: 'Review from the Client',
  type: 'document',
  fields: [
    {
      name: 'order',
      title: 'Arrange Order',
      type: 'string',
    },

    {
      name: 'image',
      title: 'User Image Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },

    {
      name: 'username',
      title: 'Name of the Client',
      type: 'string',
    },

    {
      name: 'rolecompany',
      title: 'Role of the client in Company',
      type: 'string',
    },
    {
      name: 'reviewdate',
      title: 'Date of Review',
      type: 'string',
    },

    defineField({
      name: 'message',
      title: 'Review from the client',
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
      title: 'username',
      subtitle: 'order',
    },
  },
})
