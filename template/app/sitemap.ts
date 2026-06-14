import type { MetadataRoute } from 'next'
import { siteConfig } from '@/site.config'

const base = siteConfig.seo.canonical ?? 'https://example.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
