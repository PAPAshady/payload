import type { CollectionConfig } from 'payload'

export const Blogs: CollectionConfig = {
  slug: 'blogs',
  fields: [
    { name: 'title', type: 'text', required: true, minLength: 5 },
    { name: 'slug', required: true, type: 'text', unique: true },
    { name: 'description', required: true, type: 'textarea', minLength: 15 },
    { name: 'content', type: 'richText', required: true },
    { name: 'author', type: 'relationship', relationTo: 'users', required: true },
  ],
}
