// designbrew.js (updated schema)
import {defineType} from 'sanity'

export default defineType({
  name: 'designbrew',
  title: 'Design Brew',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'video',
      title: 'Preview Video',
      type: 'file',
      options: {
        accept: 'video/mp4,video/quicktime,video/x-msvideo,video/*',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'uploadDate',
      title: 'Upload Date',
      type: 'date',
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'uploadDate',
    },
  },
})
