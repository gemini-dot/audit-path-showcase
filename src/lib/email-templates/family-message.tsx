import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  ticketReference?: string
  senderName?: string
  senderEmail?: string
  messageSubject?: string
  message?: string
}

function FamilyMessage({ ticketReference = '', senderName = '', senderEmail = '', messageSubject = '', message = '' }: Props) {
  return (
    <Html lang="fr">
      <Head />
      <Preview>Nouveau message pour la famille Chinasamy : {messageSubject}</Preview>
      <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#29231e' }}>
        <Container style={{ maxWidth: '580px', padding: '32px 24px' }}>
          <Section style={{ backgroundColor: '#0d0b0a', padding: '24px', borderTop: '3px solid #c9a96a' }}>
            <Text style={{ color: '#c9a96a', fontSize: '12px', letterSpacing: '2px' }}>FAMILLE CHINASAMY</Text>
            <Heading style={{ color: '#ffffff', fontSize: '24px' }}>Un nouveau message</Heading>
          </Section>
          {ticketReference && <Text>Référence : {ticketReference}</Text>}
          <Text>De : {senderName} {senderEmail && `(${senderEmail})`}</Text>
          <Heading as="h2" style={{ fontSize: '19px' }}>{messageSubject || 'Message reçu'}</Heading>
          <Text style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>{message}</Text>
          <Hr style={{ borderColor: '#e4d8c3' }} />
          <Text style={{ color: '#6d655c', fontSize: '13px' }}>
            Utilisez « Répondre » dans votre messagerie pour écrire à l’expéditeur.
            Votre réponse reste dans votre messagerie et n’est pas ajoutée automatiquement au ticket.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: FamilyMessage,
  subject: (data) => `[Famille Chinasamy${data['ticketReference'] ? ` · ${String(data['ticketReference'])}` : ''}] ${String(data['messageSubject'] || 'Nouveau message')}`,
  displayName: 'Notification d’un message familial',
  previewData: {
    ticketReference: 'EXEMPLE-001',
    senderName: 'Visiteur de démonstration',
    senderEmail: 'visiteur@example.com',
    messageSubject: 'Exemple de message',
    message: 'Ceci est un aperçu de notification, pas un message réellement envoyé.',
  },
} satisfies TemplateEntry