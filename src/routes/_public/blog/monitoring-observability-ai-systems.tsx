import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  ComparisonTable,
} from '@/components/kb/ContentSection'
import { generateCanonicalUrl } from '@/components/kb/SEO'

export const Route = createFileRoute(
  '/_public/blog/monitoring-observability-ai-systems',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Monitoring and Observability for AI Systems' },
      {
        name: 'description',
        content:
          'Essential metrics, tools, and practices for maintaining healthy AI infrastructure.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/monitoring-observability-ai-systems'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Monitoring and Observability for AI Systems"
      description="Essential metrics, tools, and practices for maintaining healthy AI infrastructure."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 18, 2024</span>
          <span>•</span>
          <span>16 min read</span>
        </div>
      </div>

      <ContentSection title="Why AI Observability is Different">
        <p>
          AI systems require monitoring beyond traditional infrastructure
          metrics:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li>
            <strong className="text-slate-200">Model quality:</strong> Output
            quality can degrade silently
          </li>
          <li>
            <strong className="text-slate-200">GPU utilization:</strong>{' '}
            Expensive resources need optimization
          </li>
          <li>
            <strong className="text-slate-200">Latency distribution:</strong>{' '}
            P99 matters more than average
          </li>
          <li>
            <strong className="text-slate-200">Cost tracking:</strong>{' '}
            Per-request cost visibility
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Key Metrics">
        <SubSection title="Infrastructure Metrics">
          <ComparisonTable
            headers={['Metric', 'Target', 'Alert Threshold']}
            rows={[
              ['GPU utilization', '> 70%', '< 50% (underutilized)'],
              ['GPU memory', '< 90%', '> 95% (OOM risk)'],
              ['GPU temperature', '< 80°C', '> 85°C'],
              ['Network throughput', 'As expected', 'Anomaly detection'],
            ]}
          />
        </SubSection>

        <SubSection title="Application Metrics">
          <ComparisonTable
            headers={['Metric', 'Target', 'Alert Threshold']}
            rows={[
              ['TTFT (Time to First Token)', '< 500ms', '> 1s'],
              ['Tokens per second', '> 30', '< 20'],
              ['P99 latency', '< 3s', '> 5s'],
              ['Error rate', '< 0.1%', '> 1%'],
              ['Queue depth', '< 100', '> 500'],
            ]}
          />
        </SubSection>

        <SubSection title="Model Quality Metrics">
          <ComparisonTable
            headers={['Metric', 'Purpose', 'Frequency']}
            rows={[
              ['Retrieval precision', 'RAG quality', 'Daily'],
              ['Response relevance', 'Output quality', 'Sampled'],
              ['Hallucination rate', 'Factual accuracy', 'Sampled'],
              ['User feedback', 'Satisfaction', 'Continuous'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Monitoring Stack">
        <ComparisonTable
          headers={['Component', 'Tool Options', 'Purpose']}
          rows={[
            ['Metrics', 'Prometheus, Datadog', 'Time-series metrics'],
            ['GPU metrics', 'DCGM Exporter', 'NVIDIA GPU monitoring'],
            ['Visualization', 'Grafana', 'Dashboards'],
            ['Logging', 'ELK, Loki', 'Log aggregation'],
            ['Tracing', 'Jaeger, Tempo', 'Request tracing'],
            ['Alerting', 'PagerDuty, Opsgenie', 'Incident management'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Essential Dashboards">
        <SubSection title="GPU Health Dashboard">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>GPU utilization by node and pod</li>
            <li>Memory usage and allocation</li>
            <li>Temperature and power consumption</li>
            <li>Error counts (ECC, XID)</li>
          </ul>
        </SubSection>

        <SubSection title="Inference Performance Dashboard">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Request rate and throughput</li>
            <li>Latency percentiles (P50, P95, P99)</li>
            <li>Token generation rate</li>
            <li>Queue depth and wait times</li>
          </ul>
        </SubSection>

        <SubSection title="Cost Dashboard">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Cost per request/token</li>
            <li>GPU hours by team/project</li>
            <li>Idle resource tracking</li>
            <li>Budget vs actual</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Alerting Best Practices">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">
              Alert on symptoms, not causes:
            </strong>{' '}
            "High latency" not "High CPU"
          </li>
          <li>
            <strong className="text-slate-200">Use multi-window alerts:</strong>{' '}
            Avoid flapping on transient spikes
          </li>
          <li>
            <strong className="text-slate-200">Include runbooks:</strong> Link
            to remediation steps
          </li>
          <li>
            <strong className="text-slate-200">Escalation paths:</strong> Clear
            ownership and escalation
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
              href="/blog/kubernetes-gpu-orchestration-best-practices"
              className="text-blue-400 hover:text-blue-300"
            >
              Kubernetes GPU Orchestration →
            </a>
          </li>
          <li>
            <a
              href="/kb/observability"
              className="text-blue-400 hover:text-blue-300"
            >
              Observability Deep Dive →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
