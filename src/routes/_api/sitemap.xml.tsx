import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const generateSitemap = createServerFn({ method: 'GET' }).handler(async () => {
  const baseUrl = 'https://ai-infrastructure.guide'
  const currentDate = new Date().toISOString().split('T')[0]

  // Define all pages with their priorities and change frequencies
  const pages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/kb', priority: '1.0', changefreq: 'weekly' },
    { path: '/kb/foundations', priority: '0.9', changefreq: 'monthly' },
    { path: '/kb/llms', priority: '0.9', changefreq: 'monthly' },
    { path: '/kb/rag', priority: '0.9', changefreq: 'monthly' },
    { path: '/kb/memory', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/compute', priority: '0.9', changefreq: 'monthly' },
    { path: '/kb/storage', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/networking', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/orchestration', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/nvidia-enterprise', priority: '0.9', changefreq: 'weekly' },
    { path: '/kb/security', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/observability', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/patterns', priority: '0.9', changefreq: 'monthly' },
    { path: '/kb/use-cases', priority: '0.8', changefreq: 'monthly' },
    { path: '/kb/decisions', priority: '0.8', changefreq: 'monthly' },
    // Blog pages
    { path: '/blog', priority: '0.9', changefreq: 'daily' },
    {
      path: '/blog/definitive-guide-building-ai-infrastructure',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/gpu-selection-guide-h100-vs-a100',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/high-performance-networking-ai-clusters',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/kubernetes-gpu-orchestration-best-practices',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/securing-ai-infrastructure-enterprise',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/vector-databases-production-rag',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/inference-optimization-techniques',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/ai-factory-architecture-patterns',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/rdma-networking-gpu-clusters',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/cost-optimization-ai-infrastructure',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/multi-gpu-scaling-strategies',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/llm-serving-vllm-tgi-comparison',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/building-rag-pipelines-scale',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/ai-infrastructure-cloud-vs-onprem',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/monitoring-observability-ai-systems',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/data-pipelines-ai-training',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/edge-ai-deployment-strategies',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/ai-infrastructure-team-structure',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/storage-architecture-ai-workloads',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/blog/future-ai-infrastructure-trends',
      priority: '0.8',
      changefreq: 'monthly',
    },
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`

  return sitemap
})

export const Route = createFileRoute('/_api/sitemap/xml')({
  loader: async () => {
    const sitemap = await generateSitemap()
    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600',
      },
    })
  },
})
