import type { ComponentType } from 'react'
import { template as familyMessage } from './family-message'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'family-message-gemini': { ...familyMessage, to: 'gemini@chinasamy.com' },
  'family-message-roshni': { ...familyMessage, to: 'roshni@chinasamy.com' },
  'family-message-hayden': { ...familyMessage, to: 'hayden@chinasamy.com' },
}
