import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from 'next-themes'
import { authMiddleware } from '@/server/functions/auth'
import {
  generateWebsiteSchema,
  generateOrganizationSchema,
  defaultSEO,
} from '@/components/kb/SEO'

interface MyRouterContext {
  queryClient: QueryClient
}

const scripts: React.DetailedHTMLProps<
  React.ScriptHTMLAttributes<HTMLScriptElement>,
  HTMLScriptElement
>[] = []

if (import.meta.env.VITE_INSTRUMENTATION_SCRIPT_SRC) {
  scripts.push({
    src: import.meta.env.VITE_INSTRUMENTATION_SCRIPT_SRC,
    type: 'module',
  })
}

// Generate structured data for the entire site
const websiteSchema = generateWebsiteSchema(
  defaultSEO.siteName,
  defaultSEO.siteUrl,
  defaultSEO.defaultDescription,
)

const organizationSchema = generateOrganizationSchema(
  defaultSEO.siteName,
  defaultSEO.siteUrl,
)

export const Route = createRootRouteWithContext<MyRouterContext>()({
  loader: async () => {
    const { currentUser } = await authMiddleware()

    return {
      currentUser,
    }
  },
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: defaultSEO.defaultTitle,
      },
      {
        name: 'description',
        content: defaultSEO.defaultDescription,
      },
      {
        name: 'keywords',
        content: defaultSEO.defaultKeywords.join(', '),
      },
      // Robots
      {
        name: 'robots',
        content:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      {
        name: 'googlebot',
        content: 'index, follow',
      },
      // Open Graph
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:site_name',
        content: defaultSEO.siteName,
      },
      {
        property: 'og:title',
        content: defaultSEO.defaultTitle,
      },
      {
        property: 'og:description',
        content: defaultSEO.defaultDescription,
      },
      {
        property: 'og:url',
        content: defaultSEO.siteUrl,
      },
      {
        property: 'og:locale',
        content: 'en_US',
      },
      // Twitter Card
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: defaultSEO.defaultTitle,
      },
      {
        name: 'twitter:description',
        content: defaultSEO.defaultDescription,
      },
      // Additional SEO
      {
        name: 'author',
        content: defaultSEO.siteName,
      },
      {
        name: 'theme-color',
        content: '#0f172a',
      },
      {
        name: 'color-scheme',
        content: 'dark',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'canonical',
        href: defaultSEO.siteUrl,
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
    ],
    scripts: [...scripts],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([websiteSchema, organizationSchema]),
          }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
