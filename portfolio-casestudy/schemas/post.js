import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),

    defineField({
      name: 'logoImage',
      title: 'Logo Image h-[40px]',
      type: 'image',
    }),

    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),

    defineField({
      name: 'duration',
      title: 'Duration (Mar, 2020 - Jan, 2021)',
      type: 'string',
    }),

    defineField({
      name: 'summary',
      title: 'Summary (Max 20 words)',
      type: 'string',
    }),

    defineField({
      name: 'overview',
      title: 'Overview',
      type: 'string',
    }),

    defineField({
      name: 'link',
      title: 'Link',
      type: 'string',
    }),

    defineField({
      name: 'mainImage',
      title: 'Card Image (1900*1500px)',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'role',
      title: 'Role (eg: Lead UX Designer)',
      type: 'array',
      of: [{type: 'reference', to: {type: 'role'}}],
    }),

    defineField({
      name: 'tool',
      title: 'Tool',
      type: 'array',
      of: [{type: 'reference', to: {type: 'tool'}}],
    }),

    defineField({
      name: 'responsibility',
      title: 'Responsibility (Skills)',
      type: 'array',
      of: [{type: 'reference', to: {type: 'responsibility'}}],
    }),

    defineField({
      name: 'introImage',
      title: 'Project Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'goal',
      title: 'Goal',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'finding',
              title: 'Finding',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'problem',
      title: 'Problem',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'finding',
              title: 'Finding',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'persona',
      title: 'Persona',
      type: 'string',
    }),

    defineField({
      name: 'personas',
      title: 'Perosna Image',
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
              name: 'imgcaption',
              title: 'Image Caption',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'painpoint',
      title: 'Pain Points',
      type: 'string',
    }),

    defineField({
      name: 'painpoints',
      title: 'Pain Points',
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
              name: 'imgcaption',
              title: 'Image Caption',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'wireframe',
      title: 'Wireframing Section',
      type: 'object',
      fields: [
        {
          name: 'heading',
          title: 'Design Heading(Eg. Wireframe, Ideation)',
          type: 'string',
        },
        {
          name: 'description',
          title: 'Design Description(short description)',
          type: 'string',
        },
      ],
    }),

    defineField({
      name: 'paperwireframe',
      title: 'Paper Wireframe  ',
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
              name: 'imgcaption',
              title: 'Image Caption',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'digitalwireframe',
      title: 'Digital Wireframe with Explaination of Elements ',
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
              name: 'imgcaption',
              title: 'Image Caption',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'lofiwireframe',
      title: 'Low Fidelity Prototype ( Flow of the User) ',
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
              name: 'imgcaption',
              title: 'Image Caption',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'usabilitystudies',
      title: 'Usability Studies',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'finding',
              title: 'Finding',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'refinedesign',
      title: 'Refine Section',
      type: 'object',
      fields: [
        {
          name: 'heading',
          title: 'Heading(Eg. Prototype, Refine UI)',
          type: 'string',
        },
        {
          name: 'description',
          title: 'Description(short description)',
          type: 'string',
        },
      ],
    }),

    defineField({
      name: 'mockups',
      title: 'Mockup (Before and After) ',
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
              name: 'imgcaption',
              title: 'Image Caption',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'accessibility',
      title: 'Accessibility considerations applied in the design ',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'consideration',
              title: 'Consideration',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'takeaways',
      title: 'Takeaways  ',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'subheading',
              title: 'Sub-heading Section (Impact, What i have Learn)',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Description',
              type: 'string',
            },
            {
              name: 'quote',
              title: 'Positive quote from the user.',
              type: 'string',
            },
          ],
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: 'title',
      media: 'logoImage',
    },
  },
})
