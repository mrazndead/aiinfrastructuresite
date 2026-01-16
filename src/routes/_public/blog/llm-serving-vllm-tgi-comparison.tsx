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
  '/_public/blog/llm-serving-vllm-tgi-comparison',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'LLM Serving Frameworks: vLLM vs TGI vs TensorRT-LLM' },
      {
        name: 'description',
        content:
          'Comprehensive comparison of inference engines for production LLM deployment.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/llm-serving-vllm-tgi-comparison'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="LLM Serving Frameworks: vLLM vs TGI vs TensorRT-LLM"
      description="Comprehensive comparison of inference engines for production LLM deployment."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 24, 2024</span>
          <span>•</span>
          <span>15 min read</span>
        </div>
      </div>

      <ContentSection title="Overview">
        <p>
          Choosing the right inference engine significantly impacts latency,
          throughput, and operational complexity. This guide compares the three
          leading options.
        </p>
        <ComparisonTable
          headers={['Framework', 'Developer', 'Best For']}
          rows={[
            ['vLLM', 'UC Berkeley', 'General LLM serving, highest throughput'],
            ['TGI', 'Hugging Face', 'HuggingFace models, ease of use'],
            ['TensorRT-LLM', 'NVIDIA', 'Maximum performance on NVIDIA GPUs'],
          ]}
        />
      </ContentSection>

      <ContentSection title="vLLM">
        <SubSection title="Key Features">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">PagedAttention:</strong>{' '}
              Efficient KV cache management
            </li>
            <li>
              <strong className="text-slate-200">Continuous batching:</strong>{' '}
              Dynamic request handling
            </li>
            <li>
              <strong className="text-slate-200">OpenAI-compatible API:</strong>{' '}
              Drop-in replacement
            </li>
            <li>
              <strong className="text-slate-200">Tensor parallelism:</strong>{' '}
              Multi-GPU support
            </li>
          </ul>
        </SubSection>
        <SubSection title="Performance">
          <ComparisonTable
            headers={['Metric', 'vLLM', 'vs Baseline']}
            rows={[
              ['Throughput', '2-4x HuggingFace', 'Best in class'],
              ['Latency (P50)', 'Competitive', 'Good'],
              ['Memory efficiency', 'Excellent', 'PagedAttention'],
            ]}
          />
        </SubSection>
        <InfoBox type="tip" title="When to Use vLLM">
          Best choice for most production deployments. Excellent throughput,
          easy setup, and active development.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Text Generation Inference (TGI)">
        <SubSection title="Key Features">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                HuggingFace integration:
              </strong>{' '}
              Native model support
            </li>
            <li>
              <strong className="text-slate-200">Flash Attention:</strong>{' '}
              Optimized attention
            </li>
            <li>
              <strong className="text-slate-200">Quantization:</strong> GPTQ,
              AWQ, EETQ support
            </li>
            <li>
              <strong className="text-slate-200">Streaming:</strong> Server-sent
              events
            </li>
          </ul>
        </SubSection>
        <SubSection title="Performance">
          <ComparisonTable
            headers={['Metric', 'TGI', 'vs vLLM']}
            rows={[
              ['Throughput', 'Good', '~80% of vLLM'],
              ['Latency (P50)', 'Good', 'Similar'],
              ['Ease of use', 'Excellent', 'Better docs'],
            ]}
          />
        </SubSection>
        <InfoBox type="info" title="When to Use TGI">
          Great for HuggingFace-centric workflows and when you need excellent
          documentation and support.
        </InfoBox>
      </ContentSection>

      <ContentSection title="TensorRT-LLM">
        <SubSection title="Key Features">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">NVIDIA optimization:</strong>{' '}
              Maximum GPU utilization
            </li>
            <li>
              <strong className="text-slate-200">FP8 support:</strong> H100
              Transformer Engine
            </li>
            <li>
              <strong className="text-slate-200">In-flight batching:</strong>{' '}
              Continuous batching
            </li>
            <li>
              <strong className="text-slate-200">Multi-GPU:</strong> Tensor and
              pipeline parallelism
            </li>
          </ul>
        </SubSection>
        <SubSection title="Performance">
          <ComparisonTable
            headers={['Metric', 'TensorRT-LLM', 'vs vLLM']}
            rows={[
              ['Throughput', 'Excellent', '10-30% better'],
              ['Latency (P50)', 'Best', '20-40% better'],
              ['Setup complexity', 'High', 'More complex'],
            ]}
          />
        </SubSection>
        <InfoBox type="warning" title="When to Use TensorRT-LLM">
          Best for maximum performance when you have NVIDIA expertise and can
          invest in optimization. Higher setup complexity.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Head-to-Head Comparison">
        <ComparisonTable
          headers={['Feature', 'vLLM', 'TGI', 'TensorRT-LLM']}
          rows={[
            ['Throughput', '★★★★☆', '★★★☆☆', '★★★★★'],
            ['Latency', '★★★★☆', '★★★☆☆', '★★★★★'],
            ['Ease of setup', '★★★★★', '★★★★★', '★★★☆☆'],
            ['Model support', '★★★★☆', '★★★★★', '★★★☆☆'],
            ['Documentation', '★★★★☆', '★★★★★', '★★★☆☆'],
            ['Community', '★★★★★', '★★★★☆', '★★★☆☆'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Recommendation">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">Start with vLLM:</strong> Best
            balance of performance and ease of use
          </li>
          <li>
            <strong className="text-slate-200">Consider TGI:</strong> If you're
            deep in HuggingFace ecosystem
          </li>
          <li>
            <strong className="text-slate-200">Use TensorRT-LLM:</strong> When
            you need maximum performance and have NVIDIA expertise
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
              href="/blog/inference-optimization-techniques"
              className="text-blue-400 hover:text-blue-300"
            >
              Inference Optimization Techniques →
            </a>
          </li>
          <li>
            <a
              href="/blog/kubernetes-gpu-orchestration-best-practices"
              className="text-blue-400 hover:text-blue-300"
            >
              Kubernetes GPU Orchestration →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
