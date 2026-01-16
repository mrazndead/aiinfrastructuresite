import { useEffect } from 'react'

export interface SEOProps {
  title: string
  description: string
  keywords?: string[]
  canonicalUrl?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  articlePublishedTime?: string
  articleModifiedTime?: string
  articleSection?: string
  noIndex?: boolean
}

// JSON-LD structured data types
export interface BreadcrumbItem {
  name: string
  url: string
}

export interface FAQItem {
  question: string
  answer: string
}

export function generateWebsiteSchema(
  siteName: string,
  siteUrl: string,
  description: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    description: description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/kb?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function generateOrganizationSchema(
  name: string,
  url: string,
  logo?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: name,
    url: url,
    logo: logo,
    sameAs: [],
  }
}

export function generateArticleSchema(
  title: string,
  description: string,
  url: string,
  datePublished: string,
  dateModified: string,
  authorName: string = 'AI Infrastructure Team',
  publisherName: string = 'AI Infrastructure Knowledgebase',
  image?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description: description,
    url: url,
    datePublished: datePublished,
    dateModified: dateModified,
    author: {
      '@type': 'Organization',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: publisherName,
    },
    image: image,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  }
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function generateHowToSchema(
  name: string,
  description: string,
  steps: { name: string; text: string }[],
  totalTime?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: name,
    description: description,
    totalTime: totalTime,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  }
}

export function generateCourseSchema(
  name: string,
  description: string,
  provider: string,
  url: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: name,
    description: description,
    provider: {
      '@type': 'Organization',
      name: provider,
    },
    url: url,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT10H',
    },
  }
}

// Component to inject JSON-LD into the page
export function JsonLd({ data }: { data: object | object[] }) {
  const jsonLdString = JSON.stringify(
    Array.isArray(data) ? data : data,
    null,
    0,
  )

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdString }}
    />
  )
}

// Hook to update document title (for client-side navigation)
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title
    return () => {
      document.title = previousTitle
    }
  }, [title])
}

// Default SEO values
export const defaultSEO = {
  siteName: 'AI Infrastructure Knowledgebase',
  siteUrl: 'https://ai-infrastructure.guide',
  defaultTitle: 'AI Infrastructure 101 - Complete Guide to Building AI Systems',
  defaultDescription:
    'The definitive guide to AI infrastructure. Learn about LLMs, RAG systems, GPU computing, vector databases, and enterprise deployment patterns. Free, vendor-neutral knowledge for engineers.',
  defaultKeywords: [
    'AI infrastructure',
    'AI infrastructure 101',
    'AI infrastructure basics',
    'AI infrastructure guide',
    'AI infrastructure tutorial',
    'LLM deployment',
    'RAG systems',
    'vector databases',
    'GPU computing',
    'machine learning infrastructure',
    'AI engineering',
    'MLOps',
    'AI platform',
    'enterprise AI',
    'NVIDIA AI',
    'AI microservices',
  ],
  defaultOgImage: '/og-image.png',
}

// Helper to generate full page title
export function generatePageTitle(pageTitle?: string): string {
  if (!pageTitle) return defaultSEO.defaultTitle
  return `${pageTitle} | ${defaultSEO.siteName}`
}

// Helper to generate canonical URL
export function generateCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${defaultSEO.siteUrl}${cleanPath}`
}
