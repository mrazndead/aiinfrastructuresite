import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  ComparisonTable,
} from '@/components/kb/ContentSection'
import { generateCanonicalUrl } from '@/components/kb/SEO'

export const Route = createFileRoute(
  '/_public/blog/future-ai-infrastructure-trends',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'The Future of AI Infrastructure: Trends for 2025 and Beyond' },
      {
        name: 'description',
        content:
          'Emerging technologies and trends shaping the next generation of AI infrastructure.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/future-ai-infrastructure-trends'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="The Future of AI Infrastructure: Trends for 2025 and Beyond"
      description="Emerging technologies and trends shaping the next generation of AI infrastructure."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 8, 2024</span>
          <span>•</span>
          <span>12 min read</span>
        </div>
      </div>

      <ContentSection title="Hardware Trends">
        <SubSection title="Next-Gen GPUs">
          <ComparisonTable
            headers={['Generation', 'Timeline', 'Key Improvements']}
            rows={[
              [
                'Blackwell (B200)',
                '2024-2025',
                '2x H100 performance, FP4 support',
              ],
              ['Rubin', '2026', 'Next-gen HBM, new architecture'],
              ['AMD MI400', '2025', 'Competitive with H100'],
            ]}
          />
        </SubSection>
        <SubSection title="Custom Silicon">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Groq LPU:</strong> Ultra-low
              latency inference
            </li>
            <li>
              <strong className="text-slate-200">Cerebras:</strong> Wafer-scale
              chips for training
            </li>
            <li>
              <strong className="text-slate-200">
                AWS Trainium/Inferentia:
              </strong>{' '}
              Cloud-native accelerators
            </li>
            <li>
              <strong className="text-slate-200">Google TPU v5:</strong>{' '}
              Continued evolution
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Software Trends">
        <SubSection title="Inference Optimization">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Speculative decoding:</strong>{' '}
              2-3x speedup becoming standard
            </li>
            <li>
              <strong className="text-slate-200">FP4/FP8:</strong> Lower
              precision, higher throughput
            </li>
            <li>
              <strong className="text-slate-200">Mixture of Experts:</strong>{' '}
              Sparse models for efficiency
            </li>
            <li>
              <strong className="text-slate-200">Continuous batching:</strong>{' '}
              Now table stakes
            </li>
          </ul>
        </SubSection>
        <SubSection title="Model Architecture">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Smaller, smarter models:
              </strong>{' '}
              Quality at lower cost
            </li>
            <li>
              <strong className="text-slate-200">Multi-modal:</strong> Text,
              image, audio, video unified
            </li>
            <li>
              <strong className="text-slate-200">Long context:</strong> 1M+
              token windows
            </li>
            <li>
              <strong className="text-slate-200">Agents:</strong> Autonomous AI
              systems
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Infrastructure Trends">
        <SubSection title="AI Factories">
          <p>Purpose-built facilities for AI workloads:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Integrated compute, network, storage</li>
            <li>Optimized power and cooling</li>
            <li>NVIDIA DGX SuperPOD architecture</li>
          </ul>
        </SubSection>
        <SubSection title="Sovereign AI">
          <p>Countries building domestic AI infrastructure:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Data sovereignty requirements</li>
            <li>National AI compute initiatives</li>
            <li>Regional cloud expansion</li>
          </ul>
        </SubSection>
        <SubSection title="Sustainability">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Efficiency focus:</strong>{' '}
              Performance per watt
            </li>
            <li>
              <strong className="text-slate-200">Renewable energy:</strong>{' '}
              Carbon-neutral AI
            </li>
            <li>
              <strong className="text-slate-200">Liquid cooling:</strong> Higher
              density, lower PUE
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Predictions for 2025">
        <ComparisonTable
          headers={['Trend', 'Confidence', 'Impact']}
          rows={[
            ['Inference costs drop 5x', 'High', 'Broader AI adoption'],
            ['On-device AI mainstream', 'High', 'Privacy, latency benefits'],
            ['AI agents in production', 'Medium', 'Autonomous workflows'],
            ['Open models match GPT-4', 'High', 'Democratized AI'],
            ['Custom silicon gains share', 'Medium', 'NVIDIA competition'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Preparing for the Future">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">
              Build flexible infrastructure:
            </strong>{' '}
            Avoid lock-in to specific hardware
          </li>
          <li>
            <strong className="text-slate-200">Invest in optimization:</strong>{' '}
            Efficiency gains compound
          </li>
          <li>
            <strong className="text-slate-200">Plan for multi-modal:</strong>{' '}
            Infrastructure for diverse workloads
          </li>
          <li>
            <strong className="text-slate-200">Consider sustainability:</strong>{' '}
            Efficiency and carbon footprint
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
