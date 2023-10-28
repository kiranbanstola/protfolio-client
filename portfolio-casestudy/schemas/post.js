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

    //Background Details
    defineField({
      name: 'background',
      title: 'Project Background',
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

    //Problem
    defineField({
      name: 'problem',
      title: 'Problem',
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

    //Goal
    defineField({
      name: 'goal',
      title: 'Goal',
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

        {
          name: 'successmetrics',
          title: 'Success Metrics',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'heading',
                  title: 'Heading',
                  type: 'string',
                },
                {
                  name: 'description',
                  title: 'Description',
                  type: 'string',
                },
              ],
            },
          ],
        },
      ],
    }),

    //Solution
    defineField({
      name: 'solution',
      title: 'Solution',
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

    // Research
    defineField({
      name: 'research',
      title: 'Research',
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

        {
          name: 'painPoints',
          title: 'Pain Points',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'heading',
                  title: 'Heading',
                  type: 'string',
                },
                {
                  name: 'description',
                  title: 'Description',
                  type: 'string',
                },
              ],
            },
          ],
        },
      ],
    }),

    // Challenge
    defineField({
      name: 'challenge',
      title: 'Challenge Section',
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

        {
          name: 'points',
          title: 'Challenges Occured',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'heading',
                  title: 'Heading [Flow Name eg. Customer Details Page]',
                  type: 'string',
                },
                {
                  name: 'description',
                  title: 'Description [Whats the challenge faced.]',
                  type: 'string',
                },
                {
                  name: 'image',
                  title: 'Image',
                  type: 'image',
                },
              ],
            },
          ],
        },
      ],
    }),

    //Wireframing
    defineField({
      name: 'wireframe',
      title: 'Wireframe Section',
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

    //Usability Study
    defineField({
      name: 'usabilitystudies',
      title: 'Usability Studies',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'heading',
              title: 'Heading',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Description',
              type: 'string',
            },
          ],
        },
      ],
    }),

    //Mockups
    defineField({
      name: 'mockups',
      title: 'Mockup Section',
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

    //Accessibility
    defineField({
      name: 'accessibility',
      title: 'Accessibility considerations applied in the design',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'heading',
              title: 'Heading',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Description',
              type: 'string',
            },
          ],
        },
      ],
    }),

    // Conclusion
    defineField({
      name: 'conclusion',
      title: 'Conclusion  ',
      type: 'object',
      fields: [
        {
          name: 'outcome',
          title: 'Outcome',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'heading',
                  title: 'Heading',
                  type: 'string',
                },
                {
                  name: 'description',
                  title: 'Description',
                  type: 'string',
                },
              ],
            },
          ],
        },
        {
          name: 'takeaways',
          title: 'Takeaways',
          type: 'string',
        },
      ],
    }),

    // Message
    defineField({
      name: 'message',
      title: 'Message [Write if Incompelete/NDA]',
      type: 'string',
    }),
  ],

  preview: {
    select: {
      title: 'project.title',
      media: 'project.logoImage',
    },
  },
})
