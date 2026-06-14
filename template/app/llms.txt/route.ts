import { siteConfig } from '@/site.config'

export const dynamic = 'force-static'

export function GET() {
  return new Response(siteConfig.geo.llmsTxt, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
