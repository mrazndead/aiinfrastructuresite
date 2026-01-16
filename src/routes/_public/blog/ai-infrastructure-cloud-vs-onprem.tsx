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
  '/_public/blog/ai-infrastructure-cloud-vs-onprem',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Cloud vs On-Premises AI Infrastructure: A Decision Framework' },
      {
        name: 'description',
        content:
          'When to use cloud, on-prem, or hybrid approaches for AI workloads based on your requirements.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/ai-infrastructure-cloud-vs-onprem'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Cloud vs On-Premises AI Infrastructure: A Decision Framework"
      description="When to use cloud, on-prem, or hybrid approaches for AI workloads."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 20, 2024</span>
          <span>•</span>
          <span>14 min read</span>
        </div>
      </div>

      <ContentSection title="The Decision Framework">
        <ComparisonTable
          headers={['Factor', 'Favors Cloud', 'Favors On-Prem']}
          rows={[
            [
              'Workload variability',
              'High/unpredictable',
              'Steady/predictable',
            ],
            ['Data sensitivity', 'Standard compliance', 'Strict sovereignty'],
            ['Team expertise', 'Limited infra team', 'Strong infra team'],
            ['Time to deploy', 'Need it now', 'Can wait months'],
            ['Scale', '< 100 GPUs', '> 100 GPUs long-term'],
            ['Budget model', 'OpEx preferred', 'CapEx available'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Cloud Advantages">
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">Elasticity:</strong> Scale
            up/down instantly
          </li>
          <li>
            <strong className="text-slate-200">No upfront cost:</strong> Pay as
            you go
          </li>
          <li>
            <strong className="text-slate-200">Latest hardware:</strong> Access
            H100s without procurement
          </li>
          <li>
            <strong className="text-slate-200">Managed services:</strong> Less
            operational burden
          </li>
          <li>
            <strong className="text-slate-200">Global reach:</strong> Deploy in
            any region
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="On-Premises Advantages">
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">Cost at scale:</strong> 50-70%
            cheaper for steady workloads
          </li>
          <li>
            <strong className="text-slate-200">Data control:</strong> Complete
            sovereignty
          </li>
          <li>
            <strong className="text-slate-200">No egress fees:</strong> Move
            data freely
          </li>
          <li>
            <strong className="text-slate-200">Customization:</strong> Optimize
            for your workloads
          </li>
          <li>
            <strong className="text-slate-200">Predictable costs:</strong> No
            surprise bills
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Cost Comparison">
        <ComparisonTable
          headers={['Scenario', 'Cloud (3yr)', 'On-Prem (3yr)', 'Winner']}
          rows={[
            ['8 A100s, variable use', '$500K', '$800K+', 'Cloud'],
            ['8 A100s, 24/7 use', '$800K', '$400K', 'On-Prem'],
            ['32 H100s, 24/7 use', '$3.5M', '$1.5M', 'On-Prem'],
            ['Burst training (monthly)', '$50K', 'N/A', 'Cloud'],
          ]}
        />
        <InfoBox type="info" title="Break-Even Point">
          On-prem typically breaks even at 60-70% utilization over 3 years.
          Below that, cloud is more cost-effective.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Hybrid Approach">
        <p>Most enterprises benefit from a hybrid strategy:</p>
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">On-prem:</strong> Steady-state
            inference, sensitive data
          </li>
          <li>
            <strong className="text-slate-200">Cloud:</strong> Training bursts,
            experimentation, overflow
          </li>
          <li>
            <strong className="text-slate-200">Edge:</strong> Latency-sensitive
            inference
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Decision Checklist">
        <SubSection title="Choose Cloud If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Workload is variable or unpredictable</li>
            <li>☐ Need to deploy in {'<'} 1 month</li>
            <li>☐ Limited infrastructure team</li>
            <li>☐ Experimenting with AI</li>
            <li>☐ Need global distribution</li>
          </ul>
        </SubSection>
        <SubSection title="Choose On-Prem If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Steady, predictable workload</li>
            <li>☐ {'>'} 70% GPU utilization expected</li>
            <li>☐ Strict data sovereignty requirements</li>
            <li>☐ Strong infrastructure team</li>
            <li>☐ 3+ year planning horizon</li>
          </ul>
        </SubSection>
      </ContentSection>

      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/cost-optimization-ai-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              Cost Optimization Strategies →
            </a>
          </li>
          <li>
            <a
              href="/blog/gpu-selection-guide-h100-vs-a100"
              className="text-blue-400 hover:text-blue-300"
            >
              GPU Selection Guide →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
