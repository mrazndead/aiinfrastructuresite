import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const generateRobots = createServerFn({ method: 'GET' }).handler(async () => {
  const baseUrl = 'https://ai-infrastructure.guide'

  const robots = `# AI Infrastructure Knowledgebase
# https://ai-infrastructure.guide

User-agent: *
Allow: /

# Sitemaps
Sitemap: ${baseUrl}/api/sitemap.xml

# Crawl-delay for polite crawling
Crawl-delay: 1

# Disallow admin and auth routes
Disallow: /sign-in
Disallow: /sign-up
Disallow: /sign-out
Disallow: /_protected/

# Allow all knowledge base content
Allow: /kb/
Allow: /kb/*
`

  return robots
})

export const Route = createFileRoute('/_api/robots/txt')({
  loader: async () => {
    const robots = await generateRobots()
    return new Response(robots, {
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=86400',
      },
    })
  },
})
