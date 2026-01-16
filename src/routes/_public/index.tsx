import { createFileRoute } from '@tanstack/react-router'
import { Nav } from '@/components/kb/Nav'
import { Hero } from '@/components/kb/Hero'
import { SectionGrid } from '@/components/kb/SectionGrid'
import { Footer } from '@/components/kb/Footer'
import { generateCanonicalUrl, defaultSEO } from '@/components/kb/SEO'

export const Route = createFileRoute('/_public/')({
  component: Index,
  head: () => ({
    meta: [
      {
        title:
          'AI Infrastructure 101 - Complete Guide to Building AI Systems | Knowledgebase',
      },
      {
        name: 'description',
        content:
          'The definitive guide to AI infrastructure. Learn about LLMs, RAG systems, GPU computing, NVIDIA AI Enterprise, Broadcom networking, vector databases, Kubernetes orchestration, and enterprise deployment patterns. Free, vendor-neutral knowledge for engineers.',
      },
      {
        name: 'keywords',
        content:
          'AI infrastructure, AI infrastructure 101, AI infrastructure basics, AI infrastructure guide, AI infrastructure tutorial, LLM deployment, RAG systems, vector databases, GPU computing, NVIDIA AI Enterprise, NIM microservices, Broadcom Tomahawk, AI networking, custom ASIC, machine learning infrastructure, AI engineering, MLOps, AI platform, enterprise AI, how to build AI systems',
      },
      // Open Graph
      {
        property: 'og:title',
        content:
          'AI Infrastructure 101 - Complete Guide to Building AI Systems',
      },
      {
        property: 'og:description',
        content:
          'The definitive guide to AI infrastructure. Learn about LLMs, RAG systems, GPU computing, and enterprise deployment patterns.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:url',
        content: defaultSEO.siteUrl,
      },
      {
        property: 'og:site_name',
        content: defaultSEO.siteName,
      },
      // Twitter
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'AI Infrastructure 101 - Complete Guide',
      },
      {
        name: 'twitter:description',
        content:
          'The definitive guide to AI infrastructure. Learn about LLMs, RAG systems, GPU computing, and enterprise deployment patterns.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/'),
      },
    ],
  }),
})

function Index() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Nav />
      <main>
        <Hero />
        <SectionGrid />
      </main>
      <Footer />
    </div>
  )
}
