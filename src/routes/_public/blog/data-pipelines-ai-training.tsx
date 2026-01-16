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
  '/_public/blog/data-pipelines-ai-training',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Designing Data Pipelines for AI Training at Scale' },
      {
        name: 'description',
        content:
          'From data ingestion to feature engineering: building efficient pipelines for ML workloads.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/data-pipelines-ai-training'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Designing Data Pipelines for AI Training at Scale"
      description="From data ingestion to feature engineering: building efficient pipelines for ML workloads."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 16, 2024</span>
          <span>•</span>
          <span>17 min read</span>
        </div>
      </div>

      <ContentSection title="Pipeline Architecture">
        <ComparisonTable
          headers={['Stage', 'Purpose', 'Tools']}
          rows={[
            ['Ingestion', 'Collect raw data', 'Kafka, Kinesis, Airbyte'],
            ['Storage', 'Store raw data', 'S3, GCS, HDFS'],
            ['Processing', 'Clean and transform', 'Spark, Dask, Ray'],
            ['Feature Engineering', 'Create features', 'Feast, Tecton'],
            ['Training Data', 'Prepare for training', 'TFRecords, Parquet'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Data Ingestion">
        <SubSection title="Batch vs Streaming">
          <ComparisonTable
            headers={['Approach', 'Latency', 'Complexity', 'Use Case']}
            rows={[
              ['Batch', 'Hours', 'Low', 'Historical data, retraining'],
              ['Micro-batch', 'Minutes', 'Medium', 'Near-real-time features'],
              ['Streaming', 'Seconds', 'High', 'Real-time inference'],
            ]}
          />
        </SubSection>
        <InfoBox type="tip" title="Start with Batch">
          Most ML workloads don't need real-time data. Start with batch
          pipelines and add streaming only when required.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Data Processing at Scale">
        <SubSection title="Framework Comparison">
          <ComparisonTable
            headers={['Framework', 'Best For', 'Scale']}
            rows={[
              ['Spark', 'Large-scale ETL', 'PB+'],
              ['Dask', 'Python-native, medium scale', 'TB'],
              ['Ray', 'ML workloads, distributed', 'TB-PB'],
              ['Polars', 'Single-node, fast', '100s GB'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Feature Engineering">
        <SubSection title="Feature Store Benefits">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Reusability:</strong> Share
              features across models
            </li>
            <li>
              <strong className="text-slate-200">Consistency:</strong> Same
              features in training and serving
            </li>
            <li>
              <strong className="text-slate-200">Versioning:</strong> Track
              feature changes
            </li>
            <li>
              <strong className="text-slate-200">Discovery:</strong> Find
              existing features
            </li>
          </ul>
        </SubSection>
        <SubSection title="Feature Store Options">
          <ComparisonTable
            headers={['Tool', 'Type', 'Best For']}
            rows={[
              ['Feast', 'Open source', 'Kubernetes-native teams'],
              ['Tecton', 'Managed', 'Enterprise, real-time'],
              ['Databricks', 'Integrated', 'Databricks users'],
              ['Vertex AI', 'Managed', 'GCP users'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Training Data Formats">
        <ComparisonTable
          headers={['Format', 'Pros', 'Cons', 'Use Case']}
          rows={[
            [
              'Parquet',
              'Columnar, compressed',
              'Not streaming',
              'Tabular data',
            ],
            [
              'TFRecords',
              'TensorFlow native',
              'TF only',
              'TensorFlow training',
            ],
            [
              'WebDataset',
              'Streaming, sharded',
              'Setup complexity',
              'Large datasets',
            ],
            ['HuggingFace', 'Easy to use', 'Memory overhead', 'NLP datasets'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Best Practices">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">Version everything:</strong>{' '}
            Data, features, and pipelines
          </li>
          <li>
            <strong className="text-slate-200">Validate early:</strong> Catch
            data quality issues at ingestion
          </li>
          <li>
            <strong className="text-slate-200">Partition wisely:</strong> Enable
            efficient filtering
          </li>
          <li>
            <strong className="text-slate-200">Monitor data drift:</strong>{' '}
            Detect distribution changes
          </li>
          <li>
            <strong className="text-slate-200">Document lineage:</strong> Track
            data provenance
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
              href="/blog/building-rag-pipelines-scale"
              className="text-blue-400 hover:text-blue-300"
            >
              Building RAG Pipelines →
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
