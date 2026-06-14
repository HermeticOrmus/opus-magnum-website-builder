import type { MetadataRoute } from 'next'
import { siteConfig } from '@/site.config'

const base = siteConfig.seo.canonical ?? 'https://example.com'

export default function robots(): MetadataRoute.Robots {
  if (siteConfig.noindex) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${base}/sitemap.xml`,
  }
}
