import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/public/family-contact')({
  server: {
    handlers: {
      GET: async ({ request }) => (await import('@/lib/family-contact.server')).familyContactHandler(request),
      POST: async ({ request }) => (await import('@/lib/family-contact.server')).familyContactHandler(request),
      OPTIONS: async ({ request }) => (await import('@/lib/family-contact.server')).familyContactHandler(request),
    },
  },
})