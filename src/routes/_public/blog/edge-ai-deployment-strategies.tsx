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
  '/_public/blog/edge-ai-deployment-strategies',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Edge AI Deployment: Strategies for Low-Latency Inference' },
      {
        name: 'description',
        content:
          'Deploying AI models at the edge for real-time applications with minimal latency.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/edge-ai-deployment-strategies'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Edge AI Deployment: Strategies for Low-Latency Inference"
      description="Deploying AI models at the edge for real-time applications with minimal latency."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 14, 2024</span>
          <span>•</span>
          <span>13 min read</span>
        </div>
      </div>

      <ContentSection title="Why Edge AI?">
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">Latency:</strong> Sub-100ms
            response times
          </li>
          <li>
            <strong className="text-slate-200">Privacy:</strong> Data stays
            local
          </li>
          <li>
            <strong className="text-slate-200">Reliability:</strong> Works
            offline
          </li>
          <li>
            <strong className="text-slate-200">Cost:</strong> Reduce cloud
            egress and compute
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Edge Deployment Options">
        <ComparisonTable
          headers={['Platform', 'Compute', 'Max Model', 'Use Case']}
          rows={[
            [
              'Cloudflare Workers AI',
              'Serverless GPU',
              '7B',
              'Global edge inference',
            ],
            ['AWS Wavelength', 'EC2 at 5G edge', 'Any', 'Mobile/5G apps'],
            ['NVIDIA Jetson', 'Embedded GPU', '7B', 'IoT, robotics'],
            ['Apple Neural Engine', 'On-device', '3B', 'iOS apps'],
            ['WebGPU (browser)', 'Client GPU', '1B', 'Browser apps'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Model Optimization for Edge">
        <SubSection title="Size Reduction">
          <ComparisonTable
            headers={['Technique', 'Size Reduction', 'Quality Impact']}
            rows={[
              ['Quantization (INT8)', '4x', '< 1%'],
              ['Quantization (INT4)', '8x', '1-3%'],
              ['Pruning', '2-4x', '1-2%'],
              ['Distillation', '10-50x', '5-15%'],
            ]}
          />
        </SubSection>
        <SubSection title="Inference Optimization">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">TensorRT:</strong> NVIDIA GPU
              optimization
            </li>
            <li>
              <strong className="text-slate-200">ONNX Runtime:</strong>{' '}
              Cross-platform
            </li>
            <li>
              <strong className="text-slate-200">Core ML:</strong> Apple devices
            </li>
            <li>
              <strong className="text-slate-200">TFLite:</strong> Mobile and
              embedded
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Architecture Patterns">
        <SubSection title="Hybrid Edge-Cloud">
          <p>Best of both worlds:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Edge: Simple queries, embeddings, classification</li>
            <li>Cloud: Complex generation, large models</li>
            <li>Router: Decide based on query complexity</li>
          </ul>
        </SubSection>
        <InfoBox type="tip" title="Start Hybrid">
          Deploy small models at edge for common queries, fall back to cloud for
          complex ones. Best latency and quality balance.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Use Cases">
        <ComparisonTable
          headers={['Use Case', 'Latency Need', 'Model Size', 'Platform']}
          rows={[
            ['Real-time translation', '< 100ms', '< 1B', 'Mobile'],
            ['Voice assistant', '< 200ms', '< 3B', 'Smart speaker'],
            ['Industrial inspection', '< 50ms', '< 500M', 'Jetson'],
            ['Autonomous vehicles', '< 10ms', 'Custom', 'Embedded'],
          ]}
        />
      </ContentSection>

      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/inference-optimization-techniques"
              className="text-blue-400 hover:text-blue-300"
            >
              Inference Optimization →
            </a>
          </li>
          <li>
            <a
              href="/kb/networking"
              className="text-blue-400 hover:text-blue-300"
            >
              Networking Deep Dive →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
