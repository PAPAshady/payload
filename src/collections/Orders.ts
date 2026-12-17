import { type CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  fields: [
    { name: 'orderNumber', type: 'text', required: true, unique: true },
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true },
    {
      name: 'status',
      type: 'select',
      options: [
        { value: 'pending', label: 'Pending' },
        { value: 'processing', label: 'Processing' },
        { value: 'shipped', label: 'Shipped' },
        { value: 'cancelled', label: 'Cancelled' },
        { value: 'refunded', label: 'Refunded' },
      ],
    },
    { name: 'notes', type: 'textarea' },
    { name: 'total', type: 'number', required: true, min: 1 },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'quantity', type: 'number', min: 1, defaultValue: 1, required: true },
        { name: 'unitPrice', type: 'number', min: 0, required: true },
      ],
    },
  ],
}
