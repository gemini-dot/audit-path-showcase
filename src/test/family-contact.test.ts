import { beforeEach, describe, expect, it, vi } from 'vitest'
import { webcrypto } from 'node:crypto'
import { familyContactSchema } from '../lib/family-contact'
import { handleFamilyContact } from '../lib/family-contact.server'

const origin = 'https://www.chinasamy.com'
const url = 'https://example.lovable.app/api/public/family-contact'
const input = { recipient: 'gemini', name: 'Visiteur', email: 'visiteur@example.com', subject: 'Bonjour', message: 'Un message pour la famille.', website: '' }

describe('Contact familial', () => {
  beforeEach(() => { vi.stubGlobal('crypto', webcrypto) })
  function setup() {
    let timestamp = 10000
    const deps = {
      key: 'test-only-key', now: () => timestamp,
      save: vi.fn().mockResolvedValue({ reference: 'FAM-TEST', isNew: true }),
      notify: vi.fn().mockResolvedValue('sent'), mark: vi.fn().mockResolvedValue(undefined),
    }
    const call = (method: string, body?: unknown, from = origin) => handleFamilyContact(new Request(url, {
      method, headers: { Origin: from, 'Content-Type': 'application/json' },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    }), deps)
    const submit = async (changes: Record<string, unknown> = {}) => {
      const challenge = await (await call('GET')).json()
      return call('POST', { ...input, token: challenge.token, ...changes })
    }
    return { deps, call, submit, advance: () => { timestamp += 600001 } }
  }
  it.each(['gemini', 'roshni', 'hayden'])('enregistre le ticket pour %s avant sa notification', async recipient => {
    const { deps, submit } = setup()
    const response = await submit({ recipient })
    expect(response.status).toBe(201)
    expect(deps.save.mock.calls[0]?.[0].recipient).toBe(recipient)
    expect(deps.notify.mock.calls[0]?.[0].email).toBe('visiteur@example.com')
    expect(deps.save.mock.invocationCallOrder[0]).toBeLessThan(deps.notify.mock.invocationCallOrder[0] ?? 0)
  })
  it('conserve le ticket quand la notification échoue', async () => {
    const { deps, submit } = setup()
    deps.notify.mockRejectedValue(new Error('domain_not_verified'))
    const response = await submit()
    expect(await response.json()).toEqual({ reference: 'FAM-TEST', notification: 'unavailable' })
    expect(deps.mark).toHaveBeenCalledWith(expect.any(String), 'unavailable')
  })
  it('n’envoie rien si l’enregistrement échoue', async () => {
    const { deps, submit } = setup()
    deps.save.mockRejectedValue(new Error('offline'))
    expect((await submit()).status).toBe(503)
    expect(deps.notify).not.toHaveBeenCalled()
  })
  it('ne renvoie pas deux notifications après une reprise du même dépôt', async () => {
    const { deps, submit } = setup()
    deps.save.mockResolvedValue({ reference: 'FAM-TEST', isNew: false })
    expect((await submit()).status).toBe(200)
    expect(deps.notify).not.toHaveBeenCalled()
  })
  it('refuse un destinataire arbitraire et les champs invalides', async () => {
    const { deps, submit } = setup()
    expect((await submit({ recipient: 'attacker@example.com' })).status).toBe(400)
    expect((await submit({ email: 'not-an-email' })).status).toBe(400)
    expect((await submit({ message: ' '.repeat(10) })).status).toBe(400)
    expect((await submit({ message: 'a'.repeat(5001) })).status).toBe(400)
    expect((await submit({ website: 'spam' })).status).toBe(400)
    expect(deps.save).not.toHaveBeenCalled()
  })
  it('refuse les autres origines et les signatures falsifiées', async () => {
    const { deps, call, submit } = setup()
    expect((await call('GET', undefined, 'https://attacker.example')).status).toBe(403)
    expect((await submit({ token: 'invalid' })).status).toBe(403)
    expect(deps.save).not.toHaveBeenCalled()
  })
  it('refuse une session expirée sans enregistrer le message', async () => {
    const { deps, call, advance } = setup()
    const { token } = await (await call('GET')).json()
    advance()
    expect((await call('POST', { ...input, token })).status).toBe(403)
    expect(deps.save).not.toHaveBeenCalled()
  })
  it('annonce une limitation de dépôts sans envoyer de notification', async () => {
    const { deps, submit } = setup()
    deps.save.mockRejectedValue(new Error('family_rate_limited'))
    expect((await submit()).status).toBe(429)
    expect(deps.notify).not.toHaveBeenCalled()
  })
  it('normalise l’e-mail de réponse et empêche les retours de ligne d’en-tête', () => {
    expect(familyContactSchema.parse({ ...input, email: ' Visiteur@Example.com ', token: 'test' }).email).toBe('visiteur@example.com')
    expect(familyContactSchema.safeParse({ ...input, subject: 'Bonjour\nBcc: other@example.com', token: 'test' }).success).toBe(false)
  })
})