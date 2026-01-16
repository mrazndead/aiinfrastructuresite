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
  '/_public/blog/storage-architecture-ai-workloads',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title:
          'Storage Architecture for AI Workloads: NVMe, Object, and File Systems',
      },
      {
        name: 'description',
        content:
          'Choosing the right storage tiers and architectures for training data, models, and artifacts.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/storage-architecture-ai-workloads'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Storage Architecture for AI Workloads"
      description="Choosing the right storage tiers and architectures for training data, models, and artifacts."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 10, 2024</span>
          <span>•</span>
          <span>15 min read</span>
        </div>
      </div>

      <ContentSection title="Storage Tiers">
        <ComparisonTable
          headers={['Tier', 'Technology', 'Performance', 'Cost', 'Use Case']}
          rows={[
            ['Hot', 'Local NVMe', '10+ GB/s', '$$$', 'Active training data'],
            ['Warm', 'Parallel FS', '1-10 GB/s', '$$', 'Checkpoints, models'],
            ['Cold', 'Object storage', '100s MB/s', '$', 'Archives, datasets'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Storage Technologies">
        <SubSection title="Local NVMe">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Performance:</strong> 7+ GB/s
              per drive
            </li>
            <li>
              <strong className="text-slate-200">Latency:</strong> {'<'} 100
              microseconds
            </li>
            <li>
              <strong className="text-slate-200">Use:</strong> Training data, KV
              cache
            </li>
            <li>
              <strong className="text-slate-200">Limitation:</strong> Not
              shared, ephemeral
            </li>
          </ul>
        </SubSection>

        <SubSection title="Parallel File Systems">
          <ComparisonTable
            headers={['System', 'Type', 'Throughput', 'Best For']}
            rows={[
              ['Lustre', 'Open source', '100s GB/s', 'HPC, large clusters'],
              ['GPFS/Spectrum Scale', 'IBM', '100s GB/s', 'Enterprise'],
              ['WekaFS', 'Commercial', '100s GB/s', 'AI workloads'],
              ['BeeGFS', 'Open source', '10s GB/s', 'Medium scale'],
            ]}
          />
          <InfoBox type="info" title="Lustre for AI">
            Lustre is the most common choice for AI training clusters. OCI and
            other clouds offer managed Lustre services.
          </InfoBox>
        </SubSection>

        <SubSection title="Object Storage">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">S3/GCS/Azure Blob:</strong>{' '}
              Unlimited scale, low cost
            </li>
            <li>
              <strong className="text-slate-200">Use:</strong> Raw datasets,
              model archives, logs
            </li>
            <li>
              <strong className="text-slate-200">Pattern:</strong> Stage to fast
              storage for training
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Data Movement Patterns">
        <SubSection title="Training Pipeline">
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm">
            <pre className="text-slate-300">
              {`Object Storage (cold)
    ↓ Stage before training
Parallel FS (warm)
    ↓ Load during training
Local NVMe (hot)
    ↓ GPU memory
Training`}
            </pre>
          </div>
        </SubSection>
        <SubSection title="Checkpoint Strategy">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Write checkpoints to parallel FS (fast, shared)</li>
            <li>Async copy to object storage (durable, cheap)</li>
            <li>Keep last N checkpoints on fast storage</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Sizing Guidelines">
        <ComparisonTable
          headers={['Workload', 'Local NVMe', 'Parallel FS', 'Object Storage']}
          rows={[
            ['LLM Training (70B)', '2-4 TB/node', '50-100 TB', 'PBs'],
            ['Fine-tuning', '500 GB/node', '5-10 TB', '100s TB'],
            ['Inference', '100-500 GB', '1-5 TB', '10s TB'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Best Practices">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">Tiered storage:</strong> Match
            storage tier to access pattern
          </li>
          <li>
            <strong className="text-slate-200">Data locality:</strong> Keep
            training data close to GPUs
          </li>
          <li>
            <strong className="text-slate-200">Compression:</strong> Compress
            cold data, decompress on load
          </li>
          <li>
            <strong className="text-slate-200">Caching:</strong> Use local NVMe
            as cache for remote data
          </li>
          <li>
            <strong className="text-slate-200">Versioning:</strong> Version
            datasets and models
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
              href="/blog/data-pipelines-ai-training"
              className="text-blue-400 hover:text-blue-300"
            >
              Data Pipelines for AI Training →
            </a>
          </li>
          <li>
            <a href="/kb/storage" className="text-blue-400 hover:text-blue-300">
              Storage Deep Dive →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
