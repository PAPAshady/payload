import type { CollectionConfig, Where } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'fullName',
      type: 'text',
      required: true,
      minLength: 2,
      maxLength: 40,
      admin: {
        description: "User's fullname",
      },
    },
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'User', value: 'user' },
        { label: 'Admin', value: 'admin' },
        { label: 'Super Admin', value: 'superAdmin' },
      ],
      required: true,
      defaultValue: 'user',
      admin: {
        description: "User's role",
      },

      // needs to be fixed
      access: {
        create: ({ req }) => req.user?.role === 'superAdmin',
        update: ({ req }) => req.user?.role === 'superAdmin',
      },
    },
  ],
  access: {
    admin: ({ req }) => {
      if (!req.user) return false
      return ['admin', 'superAdmin'].includes(req.user.role)
    },

    read: ({ req }): boolean | Where => {
      if (!req.user) return false
      const role = req.user.role
      if (role === 'superAdmin') return true
      if (role === 'admin') return { role: { in: ['user', 'admin'] } }
      return { id: { equals: req.user.id } }
    },

    delete: async ({ req, id }): Promise<boolean | Where> => {
      if (!req.user || !id) return false
      const role = req.user.role

      if (role === 'superAdmin') {
        const targetUser = await req.payload.findByID({ collection: 'users', id })

        if (targetUser.role !== 'superAdmin') return true

        // always make sure we have at least one superAdmin in the db
        const result = await req.payload.count({
          collection: 'users',
          where: { role: { equals: 'superAdmin' } },
        })
        if (result.totalDocs > 1) return true
      }

      if (role === 'admin') {
        return { or: [{ role: { equals: 'user' } }, { id: { equals: req.user.id } }] }
      }

      return { id: { equals: req.user.id } }
    },
    create: ({ req }) => {
      if (!req.user) return true
      // admins can create users
      return ['admin', 'superAdmin'].includes(req.user.role)
    },
    update: async ({ req, id, data }): Promise<boolean | Where> => {
      if (!req.user || !id) return false

      const role = req.user.role

      if (role === 'superAdmin') {
        const targetUser = await req.payload.findByID({ collection: 'users', id })
        const shouldDemoteSuperAdmin =
          targetUser.role === 'superAdmin' && data.role !== 'superAdmin'

        if (shouldDemoteSuperAdmin) {
          // always make sure we have at least one superAdmin in the db
          const result = await req.payload.count({
            collection: 'users',
            where: { role: { equals: 'superAdmin' } },
          })

          if (result.totalDocs > 1) return true
          else return false
        } else return true
      }

      return { id: { equals: req.user.id } }
    },
  },
}
