import { createFileRoute } from '@tanstack/react-router'
import familyHtml from '../../landing/family/index.html?raw'

// The same standalone document is previewed here and copied to the VPS.
export const Route = createFileRoute('/family')({
  server: {
    handlers: {
      GET: () => new Response(familyHtml.replace('src="famille-chinasamy.jpg"', 'src="https://www.chinasamy.com/family/famille-chinasamy.jpg"'), {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
      }),
    },
  },
})