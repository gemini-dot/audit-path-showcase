import { familyContactSchema, type FamilyContact } from './family-contact'

type Ticket = { reference: string; isNew: boolean }
type Dependencies = {
  key: string
  now: () => number
  save: (data: FamilyContact, id: string, clientHash: string) => Promise<Ticket>
  notify: (data: FamilyContact, reference: string) => Promise<'sent' | 'suppressed' | 'unavailable'>
  mark: (id: string, status: string) => Promise<void>
}

const encoder = new TextEncoder()

async function mac(value: string, key: string) {
  const signingKey = await crypto.subtle.importKey('raw', encoder.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const result = await crypto.subtle.sign('HMAC', signingKey, encoder.encode(value))
  return Array.from(new Uint8Array(result), byte => byte.toString(16).padStart(2, '0')).join('')
}

async function verify(value: string, signature: string, key: string) {
  if (!/^[a-f0-9]{64}$/.test(signature)) return false
  const signingKey = await crypto.subtle.importKey('raw', encoder.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  const bytes = Uint8Array.from(signature.match(/.{2}/g) ?? [], byte => parseInt(byte, 16))
  return crypto.subtle.verify('HMAC', signingKey, bytes, encoder.encode(value))
}

export function contactOrigin(request: Request, development: boolean) {
  const origin = request.headers.get('origin')
  if (!origin) return development ? new URL(request.url).origin : null
  if (['https://chinasamy.com', 'https://www.chinasamy.com'].includes(origin)) return origin
  if (development && origin === new URL(request.url).origin) return origin
  return null
}

export async function handleFamilyContact(request: Request, deps: Dependencies, development = false) {
  const origin = contactOrigin(request, development)
  const headers: Record<string, string> = {
    'Cache-Control': 'no-store', 'Vary': 'Origin',
    ...(origin ? { 'Access-Control-Allow-Origin': origin } : {}),
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  }
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers })
  if (!origin) return json({ error: 'Accès non autorisé.' }, 403)
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (!deps.key) return json({ error: 'Le service est momentanément indisponible.' }, 503)
  // Only the trusted hosting edge supplies this header. Never trust client X-Forwarded-For.
  const clientHash = await mac(`family-ip:${request.headers.get('cf-connecting-ip') ?? 'unknown'}`, deps.key)
  if (request.method === 'GET') {
    const payload = `${crypto.randomUUID()}.${deps.now()}`
    const signature = await mac(`${payload}|${origin}|${clientHash}`, deps.key)
    return json({ token: `${payload}.${signature}` })
  }
  if (request.method !== 'POST') return json({ error: 'Méthode non autorisée.' }, 405)
  if (!request.headers.get('content-type')?.includes('application/json')) return json({ error: 'Format incorrect.' }, 415)
  const length = Number(request.headers.get('content-length') ?? 0)
  if (length > 24000) return json({ error: 'Message trop long.' }, 413)
  let raw: string
  try {
    // Bound the actual stream too: Content-Length can be missing or forged.
    const reader = request.body?.getReader()
    if (!reader) return json({ error: 'Formulaire incomplet.' }, 400)
    const chunks: Uint8Array[] = []
    let size = 0
    for (;;) {
      const next = await reader.read()
      if (next.done) break
      size += next.value.byteLength
      if (size > 24000) { await reader.cancel(); return json({ error: 'Message trop long.' }, 413) }
      chunks.push(next.value)
    }
    const bytes = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
    raw = new TextDecoder().decode(bytes)
  } catch { return json({ error: 'Formulaire illisible.' }, 400) }
  let input: unknown
  try { input = JSON.parse(raw) } catch { return json({ error: 'Formulaire illisible.' }, 400) }
  const parsed = familyContactSchema.safeParse(input)
  if (!parsed.success) return json({ error: 'Vérifiez les champs du formulaire et votre adresse e-mail.' }, 400)
  const data = parsed.data
  const [id, issued, signature] = data.token.split('.')
  const issuedAt = Number(issued)
  if (!id || !/^[a-f0-9-]{36}$/.test(id) || !signature || !Number.isFinite(issuedAt)
    || issuedAt > deps.now() || deps.now() - issuedAt > 600000
    || !(await verify(`${id}.${issued}|${origin}|${clientHash}`, signature, deps.key))) {
    return json({ error: 'La session du formulaire a expiré. Réessayez.', expired: true }, 403)
  }
  let ticket: Ticket
  try { ticket = await deps.save(data, id, clientHash) }
  catch (error) {
    const limited = error instanceof Error && error.message === 'family_rate_limited'
    return json({ error: limited ? 'Trop de messages rapprochés. Réessayez dans une heure.' : 'Votre message n’a pas pu être enregistré. Réessayez.' }, limited ? 429 : 503)
  }
  // A retry of the same signed submission returns its reference but never sends twice.
  let notification: string = 'unchanged'
  if (ticket.isNew) {
    try { notification = await deps.notify(data, ticket.reference) } catch { notification = 'unavailable' }
    try { await deps.mark(id, notification) } catch { /* The ticket remains durable even if marking fails. */ }
  }
  return json({ reference: ticket.reference, notification }, ticket.isNew ? 201 : 200)
}

export async function familyContactHandler(request: Request) {
  return handleFamilyContact(request, {
    key: process.env['LOVABLE_API_KEY'] ?? '',
    now: Date.now,
    save: async (data, id, clientHash) => {
      const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
      const result = await supabaseAdmin.rpc('submit_family_ticket', {
        p_id: id, p_recipient: data.recipient, p_name: data.name,
        p_email: data.email, p_subject: data.subject, p_message: data.message, p_client_hash: clientHash,
      })
      if (result.error) throw new Error(result.error.message.includes('family_rate_limited') ? 'family_rate_limited' : 'ticket_save_failed')
      const ticket = result.data?.[0]
      if (!ticket) throw new Error('ticket_save_failed')
      return { reference: ticket.ticket_reference, isNew: ticket.is_new }
    },
    notify: async (data, reference) => {
      const { sendTemplateEmail } = await import('./email-templates/send-email')
      const result = await sendTemplateEmail(`family-message-${data.recipient}`, '', {
        replyTo: data.email, idempotencyKey: `family-message:${reference}`,
        templateData: { ticketReference: reference, senderName: data.name, senderEmail: data.email, messageSubject: data.subject, message: data.message },
      })
      return result.sent ? 'sent' : result.reason === 'recipient_suppressed' ? 'suppressed' : 'unavailable'
    },
    mark: async (id, status) => {
      const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
      const result = await supabaseAdmin.from('family_tickets').update({ notification_status: status }).eq('id', id)
      if (result.error) throw new Error('ticket_status_failed')
    },
  }, process.env['NODE_ENV'] === 'development')
}