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
  '/_public/blog/multi-gpu-scaling-strategies',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Multi-GPU Scaling: Tensor, Pipeline, and Data Parallelism' },
      {
        name: 'description',
        content:
          'Deep dive into parallelism strategies for training and serving large models across multiple GPUs.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/multi-gpu-scaling-strategies'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Multi-GPU Scaling: Tensor, Pipeline, and Data Parallelism"
      description="Deep dive into parallelism strategies for training and serving large models across multiple GPUs."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 26, 2024</span>
          <span>•</span>
          <span>21 min read</span>
        </div>
      </div>

      <ContentSection title="Why Multi-GPU?">
        <p>
          Large models don't fit on a single GPU. A 70B parameter model needs
          ~140GB at FP16—more than any single GPU. Multi-GPU strategies let you
          train and serve models that exceed single-GPU memory.
        </p>
      </ContentSection>

      <ContentSection title="Parallelism Strategies">
        <SubSection title="Data Parallelism">
          <p>Same model on each GPU, split the data batch:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Each GPU processes different data samples</li>
            <li>Gradients synchronized via all-reduce</li>
            <li>Simplest to implement</li>
            <li>Model must fit on single GPU</li>
          </ul>
          <ComparisonTable
            headers={['Pros', 'Cons']}
            rows={[
              ['Easy to implement', 'Model must fit on one GPU'],
              ['Near-linear scaling', 'Communication overhead at scale'],
              [
                'Works with any framework',
                'Memory inefficient (model replicated)',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Tensor Parallelism">
          <p>Split individual layers across GPUs:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Each GPU holds part of each layer</li>
            <li>Requires high-bandwidth interconnect (NVLink)</li>
            <li>Reduces per-GPU memory</li>
            <li>Best for large models on single node</li>
          </ul>
          <InfoBox type="warning" title="NVLink Required">
            Tensor parallelism requires NVLink (900 GB/s) to be efficient. PCIe
            (64 GB/s) creates severe bottlenecks.
          </InfoBox>
        </SubSection>

        <SubSection title="Pipeline Parallelism">
          <p>Different layers on different GPUs:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>GPU 1: Layers 1-20, GPU 2: Layers 21-40, etc.</li>
            <li>Works with slower interconnects</li>
            <li>Introduces pipeline bubbles (idle time)</li>
            <li>Best for multi-node training</li>
          </ul>
        </SubSection>

        <SubSection title="Comparison">
          <ComparisonTable
            headers={[
              'Strategy',
              'Memory Reduction',
              'Interconnect Need',
              'Complexity',
            ]}
            rows={[
              ['Data Parallel', 'None', 'Medium', 'Low'],
              [
                'Tensor Parallel',
                'Linear with GPUs',
                'Very High (NVLink)',
                'Medium',
              ],
              ['Pipeline Parallel', 'Linear with GPUs', 'Medium', 'High'],
              ['FSDP/ZeRO', 'Near-linear', 'High', 'Medium'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="FSDP and ZeRO">
        <p>
          Fully Sharded Data Parallel (FSDP) and ZeRO combine the best of data
          and model parallelism:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">ZeRO Stage 1:</strong> Shard
            optimizer states
          </li>
          <li>
            <strong className="text-slate-200">ZeRO Stage 2:</strong> + Shard
            gradients
          </li>
          <li>
            <strong className="text-slate-200">ZeRO Stage 3:</strong> + Shard
            parameters
          </li>
        </ul>
        <InfoBox type="tip" title="Recommendation">
          For most training workloads, start with FSDP (PyTorch) or DeepSpeed
          ZeRO Stage 2. Only use tensor parallelism for inference or when FSDP
          isn't sufficient.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Multi-GPU Inference">
        <SubSection title="Tensor Parallelism for Inference">
          <p>Split model across GPUs to reduce latency:</p>
          <ComparisonTable
            headers={['Model', '1 GPU', '2 GPU (TP)', '4 GPU (TP)']}
            rows={[
              ['LLaMA 70B latency', 'N/A (OOM)', '~100ms', '~60ms'],
              ['LLaMA 70B throughput', 'N/A', '50 tok/s', '80 tok/s'],
            ]}
          />
        </SubSection>

        <SubSection title="vLLM Configuration">
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm">
            <pre className="text-slate-300">
              {`# Run LLaMA 70B with tensor parallelism
python -m vllm.entrypoints.openai.api_server \\
    --model meta-llama/Llama-2-70b-chat-hf \\
    --tensor-parallel-size 2 \\
    --gpu-memory-utilization 0.9`}
            </pre>
          </div>
        </SubSection>
      </ContentSection>

      <ContentSection title="Best Practices">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">
              Match strategy to hardware:
            </strong>{' '}
            Tensor parallel needs NVLink, pipeline works over network
          </li>
          <li>
            <strong className="text-slate-200">Start simple:</strong> Data
            parallel or FSDP before complex strategies
          </li>
          <li>
            <strong className="text-slate-200">Profile communication:</strong>{' '}
            Use NCCL debug to identify bottlenecks
          </li>
          <li>
            <strong className="text-slate-200">Optimize batch size:</strong>{' '}
            Larger batches amortize communication overhead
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
              href="/blog/gpu-selection-guide-h100-vs-a100"
              className="text-blue-400 hover:text-blue-300"
            >
              GPU Selection Guide →
            </a>
          </li>
          <li>
            <a
              href="/blog/rdma-networking-gpu-clusters"
              className="text-blue-400 hover:text-blue-300"
            >
              RDMA Networking →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
