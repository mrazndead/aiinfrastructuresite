import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
} from '@/components/kb/ContentSection'
import { generateCanonicalUrl } from '@/components/kb/SEO'

export const Route = createFileRoute(
  '/_public/blog/ai-infrastructure-team-structure',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title: 'Building an AI Infrastructure Team: Roles and Responsibilities',
      },
      {
        name: 'description',
        content:
          'How to structure your team for successful AI infrastructure development and operations.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/ai-infrastructure-team-structure'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Building an AI Infrastructure Team: Roles and Responsibilities"
      description="How to structure your team for successful AI infrastructure development and operations."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 12, 2024</span>
          <span>•</span>
          <span>11 min read</span>
        </div>
      </div>

      <ContentSection title="Core Roles">
        <ComparisonTable
          headers={['Role', 'Focus', 'Key Skills']}
          rows={[
            [
              'AI Infrastructure Engineer',
              'Platform, GPUs, networking',
              'Kubernetes, CUDA, networking',
            ],
            [
              'ML Engineer',
              'Model deployment, MLOps',
              'PyTorch, serving frameworks',
            ],
            ['Data Engineer', 'Pipelines, storage', 'Spark, Kafka, SQL'],
            [
              'Platform Engineer',
              'Developer experience',
              'IaC, CI/CD, Kubernetes',
            ],
            [
              'SRE',
              'Reliability, monitoring',
              'Observability, incident response',
            ],
          ]}
        />
      </ContentSection>

      <ContentSection title="Team Structures by Size">
        <SubSection title="Startup (5-10 people)">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>1-2 ML Engineers (full-stack)</li>
            <li>1 Platform/Infra Engineer</li>
            <li>Use managed services heavily</li>
          </ul>
        </SubSection>
        <SubSection title="Growth (20-50 people)">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>3-5 ML Engineers</li>
            <li>2-3 AI Infrastructure Engineers</li>
            <li>1-2 Data Engineers</li>
            <li>1 SRE</li>
          </ul>
        </SubSection>
        <SubSection title="Enterprise (100+ people)">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Dedicated AI Platform team (10-20)</li>
            <li>Specialized roles (GPU, networking, security)</li>
            <li>Embedded ML Engineers in product teams</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Hiring Priorities">
        <ComparisonTable
          headers={['Stage', 'First Hire', 'Second Hire', 'Third Hire']}
          rows={[
            [
              'MVP',
              'Full-stack ML Engineer',
              'Platform Engineer',
              'Data Engineer',
            ],
            ['Scale', 'AI Infra Engineer', 'SRE', 'Security Engineer'],
            ['Enterprise', 'Team Lead', 'Specialists', 'Developer Advocates'],
          ]}
        />
        <InfoBox type="tip" title="Hire for Breadth First">
          Early hires should be generalists who can wear multiple hats.
          Specialize as you scale.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Skills Matrix">
        <ComparisonTable
          headers={['Skill', 'ML Eng', 'Infra Eng', 'Data Eng', 'SRE']}
          rows={[
            ['PyTorch/TensorFlow', '★★★★★', '★★☆☆☆', '★★☆☆☆', '★☆☆☆☆'],
            ['Kubernetes', '★★★☆☆', '★★★★★', '★★☆☆☆', '★★★★★'],
            ['GPU/CUDA', '★★★★☆', '★★★★★', '★☆☆☆☆', '★★☆☆☆'],
            ['Data pipelines', '★★☆☆☆', '★★☆☆☆', '★★★★★', '★★☆☆☆'],
            ['Monitoring', '★★☆☆☆', '★★★☆☆', '★★☆☆☆', '★★★★★'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Best Practices">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">Cross-functional squads:</strong>{' '}
            Combine ML, infra, and data skills
          </li>
          <li>
            <strong className="text-slate-200">Shared on-call:</strong> Everyone
            understands production
          </li>
          <li>
            <strong className="text-slate-200">Documentation culture:</strong>{' '}
            Runbooks, architecture docs
          </li>
          <li>
            <strong className="text-slate-200">Continuous learning:</strong> AI
            moves fast, invest in training
          </li>
        </ul>
      </ContentSection>

      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/definitive-guide-building-ai-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              Definitive Guide to AI Infrastructure →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
