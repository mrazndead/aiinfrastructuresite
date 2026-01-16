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
  '/_public/blog/gpu-selection-guide-h100-vs-a100',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title: 'GPU Selection Guide: H100 vs A100 vs L4 for AI Workloads',
      },
      {
        name: 'description',
        content:
          'Deep dive into NVIDIA GPU architectures, performance benchmarks, and cost analysis for different AI workload types. Learn which GPU is right for your use case.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/gpu-selection-guide-h100-vs-a100'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="GPU Selection Guide: H100 vs A100 vs L4 for AI Workloads"
      description="Deep dive into NVIDIA GPU architectures, performance benchmarks, and cost analysis for different AI workload types."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>January 7, 2025</span>
          <span>•</span>
          <span>18 min read</span>
          <span>•</span>
          <span>AI Infrastructure Team</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['GPU', 'NVIDIA', 'Hardware'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ContentSection title="Introduction">
        <p>
          Selecting the right GPU for your AI workloads is one of the most
          critical infrastructure decisions you'll make. The choice impacts
          performance, cost, and scalability of your entire AI operation. With
          NVIDIA's diverse lineup spanning from consumer RTX cards to datacenter
          H100s, understanding the tradeoffs is essential.
        </p>
        <p>
          This guide provides a comprehensive comparison of NVIDIA's datacenter
          GPUs, helping you make informed decisions based on your specific
          workload requirements, budget constraints, and scaling needs.
        </p>
      </ContentSection>

      <ContentSection title="Understanding GPU Architectures">
        <SubSection title="NVIDIA GPU Generations">
          <p>
            Each NVIDIA architecture generation brings significant improvements
            in AI performance. Understanding these generations helps
            contextualize the capabilities of each GPU.
          </p>
          <ComparisonTable
            headers={['Architecture', 'Year', 'Key GPUs', 'AI Innovations']}
            rows={[
              [
                'Blackwell',
                '2024',
                'B200, GB200',
                '2nd Gen Transformer Engine, FP4 support',
              ],
              ['Hopper', '2022', 'H100, H200', 'Transformer Engine, FP8, HBM3'],
              [
                'Ada Lovelace',
                '2022',
                'L4, L40S, RTX 4090',
                '4th Gen Tensor Cores, DLSS 3',
              ],
              [
                'Ampere',
                '2020',
                'A100, A10G, A30',
                '3rd Gen Tensor Cores, TF32, MIG',
              ],
              ['Turing', '2018', 'T4', '1st Gen Tensor Cores, INT8'],
            ]}
          />
        </SubSection>

        <SubSection title="Key GPU Specifications Explained">
          <ul className="list-disc list-inside space-y-3 text-slate-400">
            <li>
              <strong className="text-slate-200">VRAM:</strong> Video memory
              determines maximum model size. More VRAM = larger models without
              multi-GPU splitting.
            </li>
            <li>
              <strong className="text-slate-200">Memory Bandwidth:</strong>{' '}
              Speed of data transfer between memory and compute units. Critical
              for inference throughput.
            </li>
            <li>
              <strong className="text-slate-200">Tensor Cores:</strong>{' '}
              Specialized units for matrix operations. More = faster training
              and inference.
            </li>
            <li>
              <strong className="text-slate-200">TDP:</strong> Thermal Design
              Power indicates power consumption and cooling requirements.
            </li>
            <li>
              <strong className="text-slate-200">Interconnect:</strong> NVLink
              bandwidth for multi-GPU communication. Essential for distributed
              training.
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Datacenter GPU Comparison">
        <SubSection title="NVIDIA H100 (Hopper)">
          <p>
            The H100 is NVIDIA's flagship datacenter GPU, designed for the most
            demanding AI workloads. It offers unprecedented performance for
            transformer-based models.
          </p>
          <ComparisonTable
            headers={['Specification', 'H100 SXM', 'H100 PCIe']}
            rows={[
              ['VRAM', '80 GB HBM3', '80 GB HBM3'],
              ['Memory Bandwidth', '3.35 TB/s', '2.0 TB/s'],
              ['FP16 Tensor TFLOPS', '1,979', '1,513'],
              ['FP8 Tensor TFLOPS', '3,958', '3,026'],
              ['TDP', '700W', '350W'],
              ['NVLink', '900 GB/s', '600 GB/s'],
              ['MIG Support', '7 instances', '7 instances'],
            ]}
          />
          <InfoBox type="info" title="Best For">
            Large model training (70B+ parameters), high-throughput inference,
            research requiring cutting-edge performance. The Transformer Engine
            provides 3x speedup over A100 for transformer workloads.
          </InfoBox>
        </SubSection>

        <SubSection title="NVIDIA A100 (Ampere)">
          <p>
            The A100 remains the production workhorse for many organizations. It
            offers excellent performance at a lower price point than H100, with
            wide availability.
          </p>
          <ComparisonTable
            headers={['Specification', 'A100 80GB', 'A100 40GB']}
            rows={[
              ['VRAM', '80 GB HBM2e', '40 GB HBM2e'],
              ['Memory Bandwidth', '2.0 TB/s', '1.6 TB/s'],
              ['FP16 Tensor TFLOPS', '312', '312'],
              ['TF32 Tensor TFLOPS', '156', '156'],
              ['TDP', '400W', '400W'],
              ['NVLink', '600 GB/s', '600 GB/s'],
              ['MIG Support', '7 instances', '7 instances'],
            ]}
          />
          <InfoBox type="info" title="Best For">
            Production inference at scale, training medium-sized models
            (7B-70B), organizations with existing A100 infrastructure. Excellent
            price-performance ratio.
          </InfoBox>
        </SubSection>

        <SubSection title="NVIDIA L4 (Ada Lovelace)">
          <p>
            The L4 is optimized for inference workloads, offering excellent
            efficiency in a low-power form factor. Ideal for deploying models at
            scale.
          </p>
          <ComparisonTable
            headers={['Specification', 'L4']}
            rows={[
              ['VRAM', '24 GB GDDR6'],
              ['Memory Bandwidth', '300 GB/s'],
              ['FP16 Tensor TFLOPS', '242'],
              ['INT8 Tensor TOPS', '485'],
              ['TDP', '72W'],
              ['Form Factor', 'Single-slot, low-profile'],
            ]}
          />
          <InfoBox type="info" title="Best For">
            High-volume inference, cost-sensitive deployments, edge/branch
            deployments, video AI workloads. 72W TDP enables dense deployments.
          </InfoBox>
        </SubSection>

        <SubSection title="NVIDIA L40S">
          <p>
            The L40S bridges the gap between L4 and A100, offering more VRAM and
            compute for demanding inference and light training workloads.
          </p>
          <ComparisonTable
            headers={['Specification', 'L40S']}
            rows={[
              ['VRAM', '48 GB GDDR6'],
              ['Memory Bandwidth', '864 GB/s'],
              ['FP16 Tensor TFLOPS', '362'],
              ['FP8 Tensor TFLOPS', '724'],
              ['TDP', '350W'],
            ]}
          />
          <InfoBox type="info" title="Best For">
            Medium-sized model inference (13B-30B), fine-tuning, multimodal AI,
            graphics + AI hybrid workloads.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Performance Benchmarks">
        <SubSection title="LLM Inference Performance">
          <p>
            Real-world inference performance varies significantly based on model
            size, batch size, and optimization techniques.
          </p>
          <ComparisonTable
            headers={['Model', 'H100', 'A100 80GB', 'L4', 'L40S']}
            rows={[
              ['LLaMA 7B (tokens/sec)', '2,500', '1,200', '450', '800'],
              ['LLaMA 13B (tokens/sec)', '1,800', '850', '280', '550'],
              ['LLaMA 70B (tokens/sec)', '450', '180', 'N/A', 'N/A'],
              ['Mistral 7B (tokens/sec)', '2,800', '1,400', '520', '920'],
            ]}
          />
          <p className="text-sm text-slate-500 mt-2">
            * Benchmarks using vLLM with continuous batching, batch size 32,
            FP16 precision
          </p>
        </SubSection>

        <SubSection title="Training Performance">
          <p>Training throughput comparison for common model architectures.</p>
          <ComparisonTable
            headers={['Workload', 'H100', 'A100 80GB', 'Speedup']}
            rows={[
              ['GPT-3 175B (samples/sec)', '142', '47', '3.0x'],
              ['BERT Large (samples/sec)', '8,400', '3,200', '2.6x'],
              ['ResNet-50 (images/sec)', '12,500', '5,800', '2.2x'],
              ['Stable Diffusion (images/sec)', '45', '18', '2.5x'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Cost Analysis">
        <SubSection title="Cloud GPU Pricing">
          <p>
            Cloud pricing varies significantly by provider and commitment level.
            Here are typical on-demand rates:
          </p>
          <ComparisonTable
            headers={['GPU', 'AWS', 'GCP', 'Azure', 'Lambda Labs']}
            rows={[
              ['H100 80GB', '$4.00/hr', '$3.50/hr', '$3.80/hr', '$2.49/hr'],
              ['A100 80GB', '$3.20/hr', '$2.90/hr', '$3.00/hr', '$1.99/hr'],
              ['A100 40GB', '$2.50/hr', '$2.20/hr', '$2.40/hr', '$1.29/hr'],
              ['L4', '$0.80/hr', '$0.70/hr', '$0.75/hr', 'N/A'],
              ['T4', '$0.50/hr', '$0.35/hr', '$0.45/hr', 'N/A'],
            ]}
          />
          <p className="text-sm text-slate-500 mt-2">
            * Prices as of January 2025, subject to change. Spot instances can
            be 60-80% cheaper.
          </p>
        </SubSection>

        <SubSection title="Cost-Performance Analysis">
          <p>
            When evaluating GPUs, consider cost per unit of work, not just
            hourly rate.
          </p>
          <ComparisonTable
            headers={['Metric', 'H100', 'A100 80GB', 'L4']}
            rows={[
              ['Cost per 1M tokens (inference)', '$0.08', '$0.12', '$0.06'],
              ['Cost per training hour (70B model)', '$32', '$51', 'N/A'],
              ['TCO for 1B tokens/day (monthly)', '$2,400', '$3,600', '$1,800'],
            ]}
          />
          <InfoBox type="tip" title="Cost Optimization">
            For inference-heavy workloads, L4 often provides the best
            cost-performance ratio. For training, H100's 3x speedup over A100
            often justifies the higher hourly cost.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="GPU Selection Decision Framework">
        <SubSection title="Decision Tree">
          <div className="bg-slate-900/50 rounded-lg p-6 font-mono text-sm">
            <pre className="text-slate-300 whitespace-pre-wrap">
              {`START: What's your primary workload?
│
├─► TRAINING (fine-tuning or pre-training)
│   ├─► Large model (70B+)? → H100 80GB (multiple)
│   ├─► Medium model (7B-70B)? → A100 80GB
│   └─► Small model (<7B)? → A100 40GB or L40S
│
├─► INFERENCE (production serving)
│   ├─► Latency critical (<100ms)?
│   │   ├─► Large model? → H100
│   │   └─► Small/medium model? → L4 or L40S
│   │
│   ├─► Throughput critical?
│   │   ├─► Large model? → A100 80GB + batching
│   │   └─► Small model? → Multiple L4s
│   │
│   └─► Cost critical?
│       ├─► Can use quantization? → L4 with INT8
│       └─► Need FP16 quality? → A100 spot instances
│
└─► DEVELOPMENT (experimentation)
    ├─► Serious production prep? → A100 40GB
    ├─► Prototyping? → L4 or T4
    └─► Local development? → RTX 4090`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Workload-Specific Recommendations">
          <ComparisonTable
            headers={['Use Case', 'Recommended GPU', 'Why']}
            rows={[
              [
                'LLM Training (70B+)',
                '8x H100 SXM',
                'NVLink for fast multi-GPU, Transformer Engine',
              ],
              [
                'LLM Fine-tuning (7B-13B)',
                'A100 80GB',
                'Sufficient VRAM, good price-performance',
              ],
              [
                'High-volume Inference',
                'L4 cluster',
                'Best cost per token, low power',
              ],
              [
                'Low-latency Inference',
                'H100 or L40S',
                'Fastest single-request latency',
              ],
              [
                'RAG Pipeline',
                'L4 or A10G',
                'Embedding + inference, cost-effective',
              ],
              ['Multimodal AI', 'L40S', 'Good VRAM, graphics capabilities'],
              ['Edge Deployment', 'L4', '72W TDP, single-slot form factor'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Multi-GPU Considerations">
        <SubSection title="Interconnect Importance">
          <p>
            For multi-GPU workloads, interconnect bandwidth is critical. NVLink
            provides 10x+ the bandwidth of PCIe.
          </p>
          <ComparisonTable
            headers={['Interconnect', 'Bandwidth', 'Use Case']}
            rows={[
              [
                'NVLink 4.0 (H100)',
                '900 GB/s',
                'Large model training, tensor parallelism',
              ],
              [
                'NVLink 3.0 (A100)',
                '600 GB/s',
                'Multi-GPU training, inference',
              ],
              ['PCIe 5.0', '64 GB/s', 'Single GPU or data parallelism only'],
              ['PCIe 4.0', '32 GB/s', 'Budget deployments, inference'],
            ]}
          />
        </SubSection>

        <SubSection title="Scaling Strategies">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Tensor Parallelism:</strong>{' '}
              Split layers across GPUs. Requires high-bandwidth interconnect
              (NVLink).
            </li>
            <li>
              <strong className="text-slate-200">Pipeline Parallelism:</strong>{' '}
              Different layers on different GPUs. Works with slower
              interconnects.
            </li>
            <li>
              <strong className="text-slate-200">Data Parallelism:</strong> Same
              model on each GPU, split batches. Most flexible.
            </li>
          </ul>
          <InfoBox type="warning" title="Interconnect Matters">
            Without NVLink, tensor parallelism becomes a bottleneck. For
            PCIe-only systems, prefer data parallelism or pipeline parallelism.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Practical Recommendations">
        <SubSection title="For Startups">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Start with cloud A100s or L4s on spot instances</li>
            <li>Use managed inference services initially</li>
            <li>Invest in H100s only when you have proven demand</li>
            <li>Consider GPU clouds (Lambda, RunPod) for 50%+ savings</li>
          </ul>
        </SubSection>

        <SubSection title="For Enterprises">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Reserve H100 capacity for training workloads</li>
            <li>Deploy L4 clusters for inference at scale</li>
            <li>Consider on-prem for predictable, high-volume workloads</li>
            <li>Implement MIG for multi-tenant GPU sharing</li>
          </ul>
        </SubSection>

        <SubSection title="For Research">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>H100 SXM for cutting-edge model development</li>
            <li>Leverage academic cloud credits when available</li>
            <li>Consider DGX systems for dedicated research clusters</li>
            <li>Use A100s for reproducibility with existing benchmarks</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          GPU selection is a nuanced decision that depends on your specific
          workload, budget, and scaling requirements. The H100 offers unmatched
          performance for training and low-latency inference, while the A100
          remains an excellent choice for production workloads. The L4 provides
          exceptional value for high-volume inference deployments.
        </p>
        <p>Key takeaways:</p>
        <ul className="list-disc list-inside space-y-2 text-slate-400 mt-4">
          <li>Match GPU to workload: training vs inference vs development</li>
          <li>Consider total cost of ownership, not just hourly rates</li>
          <li>Plan for interconnect requirements in multi-GPU setups</li>
          <li>Start with cloud, move to on-prem for predictable workloads</li>
          <li>Benchmark on your specific models before committing</li>
        </ul>
      </ContentSection>

      {/* Related Posts */}
      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/multi-gpu-scaling-strategies"
              className="text-blue-400 hover:text-blue-300"
            >
              Multi-GPU Scaling: Tensor, Pipeline, and Data Parallelism →
            </a>
          </li>
          <li>
            <a
              href="/blog/cost-optimization-ai-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              Cost Optimization Strategies for AI Infrastructure →
            </a>
          </li>
          <li>
            <a href="/kb/compute" className="text-blue-400 hover:text-blue-300">
              Compute Deep Dive: Full GPU Guide →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
