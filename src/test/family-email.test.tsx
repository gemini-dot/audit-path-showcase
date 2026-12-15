import { createElement } from 'react'
import { render } from '@react-email/render'
import { describe, expect, it } from 'vitest'
import { TEMPLATES } from '../lib/email-templates/registry'

describe('Notifications familiales', () => {
  it.each([
    ['gemini', 'gemini@chinasamy.com'],
    ['roshni', 'roshni@chinasamy.com'],
    ['hayden', 'hayden@chinasamy.com'],
  ])('fixe l’adresse de %s', (name, address) => {
    expect(TEMPLATES[`family-message-${name}`]?.to).toBe(address)
  })

  it('rend la notification et échappe le contenu du visiteur', async () => {
    const entry = TEMPLATES['family-message-gemini']
    if (!entry) throw new Error('Notification manquante')
    const html = await render(createElement(entry.component, {
      ticketReference: 'FAM-123',
      messageSubject: 'Bonjour',
      message: '<script>alerte</script>',
    }))
    expect(html).toContain('FAM-123')
    expect(html).toContain('&lt;script&gt;')
    expect(html).not.toContain('<script>alerte</script>')
  })
})