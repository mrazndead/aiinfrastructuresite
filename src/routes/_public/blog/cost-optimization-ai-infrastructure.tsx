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
  '/_public/blog/cost-optimization-ai-infrastructure',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Cost Optimization Strategies for AI Infrastructure' },
      {
        name: 'description',
        content:
          'Practical strategies to reduce AI infrastructure costs by 50-70% without sacrificing performance.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/cost-optimization-ai-infrastructure'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Cost Optimization Strategies for AI Infrastructure"
      description="Practical strategies to reduce AI infrastructure costs by 50-70% without sacrificing performance."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 28, 2024</span>
          <span>•</span>
          <span>13 min read</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['Cost', 'Optimization', 'FinOps'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ContentSection title="The Cost Challenge">
        <p>
          AI infrastructure is expensive. A single H100 costs $3-4/hour in the
          cloud, and training large models can cost millions. Without careful
          optimization, costs can spiral out of control. This guide covers
          proven strategies to reduce costs by 50-70%.
        </p>
      </ContentSection>

      <ContentSection title="1. Right-Size Your GPUs">
        <p>Don't default to the most powerful GPU. Match GPU to workload:</p>
        <ComparisonTable
          headers={['Workload', 'Recommended GPU', 'Cost/hr', 'vs H100']}
          rows={[
            ['Small model inference (<7B)', 'L4', '$0.70', '80% savings'],
            ['Medium inference (7-13B)', 'A10G', '$1.20', '65% savings'],
            ['Large inference (70B+)', 'A100 80GB', '$2.50', '35% savings'],
            ['Training (any)', 'H100', '$3.50', 'Baseline'],
          ]}
        />
        <InfoBox type="tip" title="Start Small">
          Always benchmark on smaller GPUs first. Many workloads run fine on L4
          or A10G at a fraction of the cost.
        </InfoBox>
      </ContentSection>

      <ContentSection title="2. Use Spot/Preemptible Instances">
        <p>Spot instances offer 60-80% savings for interruptible workloads:</p>
        <ComparisonTable
          headers={['Provider', 'Spot Discount', 'Best For']}
          rows={[
            ['AWS', '60-90%', 'Training, batch inference'],
            ['GCP', '60-70%', 'Training, experimentation'],
            ['Azure', '50-80%', 'Training, dev/test'],
          ]}
        />
        <SubSection title="Spot-Friendly Workloads">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Training with checkpointing (resume on interruption)</li>
            <li>Batch inference jobs</li>
            <li>Development and experimentation</li>
            <li>Non-critical preprocessing</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="3. Implement Quantization">
        <p>Reduce precision to cut memory and compute costs:</p>
        <ComparisonTable
          headers={['Precision', 'Memory Savings', 'Cost Impact', 'Quality']}
          rows={[
            ['FP16 → INT8', '50%', 'Can use smaller GPU', '< 1% loss'],
            ['FP16 → INT4', '75%', 'Significant savings', '1-3% loss'],
          ]}
        />
        <InfoBox type="info" title="Example">
          A 70B model at FP16 needs 140GB VRAM (2x A100). At INT4, it needs 35GB
          (1x A100). That's 50% cost reduction.
        </InfoBox>
      </ContentSection>

      <ContentSection title="4. Optimize Batching">
        <p>
          Higher batch sizes = better GPU utilization = lower cost per request:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">Use continuous batching:</strong>{' '}
            vLLM, TGI handle this automatically
          </li>
          <li>
            <strong className="text-slate-200">Tune batch size:</strong> Find
            the sweet spot for your latency requirements
          </li>
          <li>
            <strong className="text-slate-200">Queue requests:</strong> Brief
            delays can significantly improve batching
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="5. Implement Caching">
        <SubSection title="Semantic Caching">
          <p>Cache responses for similar queries:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>20-40% cache hit rate typical</li>
            <li>100% cost savings on cache hits</li>
            <li>Use vector similarity for matching</li>
          </ul>
        </SubSection>
        <SubSection title="KV Cache Sharing">
          <p>Share KV cache for common prefixes (system prompts):</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>30-50% latency reduction</li>
            <li>Proportional cost savings</li>
            <li>Built into vLLM, TGI</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="6. Auto-Scale Aggressively">
        <p>Scale to zero when idle, scale up quickly when needed:</p>
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">Scale to zero:</strong> No
            traffic = no cost
          </li>
          <li>
            <strong className="text-slate-200">Predictive scaling:</strong>{' '}
            Scale up before traffic spikes
          </li>
          <li>
            <strong className="text-slate-200">Queue-based scaling:</strong>{' '}
            Scale based on request queue depth
          </li>
        </ul>
        <InfoBox type="warning" title="Cold Start Trade-off">
          Scaling to zero means cold starts (10-60s for large models). Keep
          minimum replicas for latency-sensitive workloads.
        </InfoBox>
      </ContentSection>

      <ContentSection title="7. Use Tiered Model Routing">
        <p>Route requests to the cheapest model that can handle them:</p>
        <ComparisonTable
          headers={['Query Type', 'Model', 'Cost/1K tokens']}
          rows={[
            ['Simple Q&A', 'GPT-3.5 / Mistral 7B', '$0.0005'],
            ['Standard tasks', 'GPT-4o-mini / LLaMA 70B', '$0.002'],
            ['Complex reasoning', 'GPT-4o / Claude Sonnet', '$0.01'],
          ]}
        />
        <p className="mt-4 text-slate-400">
          With proper routing, 70% of requests can use cheap models, reducing
          average cost by 50-70%.
        </p>
      </ContentSection>

      <ContentSection title="8. Consider Alternative Providers">
        <p>GPU clouds often offer 50-70% savings vs hyperscalers:</p>
        <ComparisonTable
          headers={['Provider', 'A100 80GB/hr', 'vs AWS']}
          rows={[
            ['AWS', '$3.20', 'Baseline'],
            ['Lambda Labs', '$1.99', '38% savings'],
            ['RunPod', '$2.49', '22% savings'],
            ['Vast.ai', '$1.50', '53% savings'],
          ]}
        />
      </ContentSection>

      <ContentSection title="9. Monitor and Optimize Continuously">
        <SubSection title="Key Metrics to Track">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">GPU utilization:</strong>{' '}
              Target {'>'} 70%
            </li>
            <li>
              <strong className="text-slate-200">Cost per request:</strong>{' '}
              Track trends
            </li>
            <li>
              <strong className="text-slate-200">Idle time:</strong> Minimize
              with auto-scaling
            </li>
            <li>
              <strong className="text-slate-200">Cache hit rate:</strong>{' '}
              Optimize caching strategy
            </li>
          </ul>
        </SubSection>
        <SubSection title="FinOps Practices">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Set budgets and alerts</li>
            <li>Review costs weekly</li>
            <li>Tag resources for attribution</li>
            <li>Regular optimization reviews</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Cost Optimization Checklist">
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>☐ Right-sized GPUs for each workload</li>
          <li>☐ Spot instances for training and batch jobs</li>
          <li>☐ INT8 quantization for inference</li>
          <li>☐ Continuous batching enabled</li>
          <li>☐ Semantic caching implemented</li>
          <li>☐ Auto-scaling configured</li>
          <li>☐ Model routing for cost optimization</li>
          <li>☐ Cost monitoring and alerts in place</li>
        </ul>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          AI infrastructure costs are manageable with the right strategies.
          Start with the highest-impact optimizations: right-sizing, spot
          instances, and quantization. Then layer on caching, auto-scaling, and
          model routing. With disciplined FinOps practices, you can reduce costs
          by 50-70% while maintaining performance.
        </p>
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
              href="/blog/inference-optimization-techniques"
              className="text-blue-400 hover:text-blue-300"
            >
              Inference Optimization Techniques →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
