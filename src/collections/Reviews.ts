import type { CollectionConfig } from 'payload'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  fields: [
    { name: 'user', type: 'relationship', relationTo: 'users', required: true },
    { name: 'product', type: 'relationship', relationTo: 'products', required: true },
    { name: 'text', type: 'textarea', required: true, minLength: 1 },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
  ],
}
