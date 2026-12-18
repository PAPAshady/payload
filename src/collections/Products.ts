import { type CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', required: true, minLength: 3, maxLength: 50 },
    { name: 'price', type: 'number', required: true, min: 0 },
    { name: 'description', type: 'text', required: false, minLength: 10 },
    { name: 'slug', type: 'text', required: true, minLength: 1, unique: true },
    {
      name: 'status',
      type: 'select',
      options: [
        { value: 'draft', label: 'Draft' },
        { value: 'active', label: 'Active' },
        { value: 'archived', label: 'Archived' },
      ],
      required: true,
    },
    { name: 'quantity', type: 'number', defaultValue: 0, min: 0, required: true },
    { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true },
  ],
}
