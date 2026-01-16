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
  '/_public/blog/vector-databases-production-rag',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'Vector Databases for Production RAG: A Comparison Guide' },
      {
        name: 'description',
        content:
          'Compare Pinecone, Weaviate, Qdrant, Milvus, and pgvector for enterprise RAG deployments. Performance benchmarks, features, and selection criteria.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/vector-databases-production-rag'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Vector Databases for Production RAG: A Comparison Guide"
      description="Compare Pinecone, Weaviate, Qdrant, Milvus, and pgvector for enterprise RAG deployments."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>January 3, 2025</span>
          <span>•</span>
          <span>16 min read</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['Vector DB', 'RAG', 'Storage'].map((tag) => (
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
          Vector databases are the backbone of modern RAG (Retrieval-Augmented
          Generation) systems. They store embeddings and enable fast similarity
          search, allowing LLMs to access relevant context from your knowledge
          base.
        </p>
        <p>
          Choosing the right vector database impacts query latency, scalability,
          operational complexity, and cost. This guide compares the leading
          options to help you make an informed decision.
        </p>
      </ContentSection>

      <ContentSection title="Vector Database Comparison">
        <SubSection title="Overview">
          <ComparisonTable
            headers={['Database', 'Type', 'Best For', 'Scale']}
            rows={[
              [
                'Pinecone',
                'Managed SaaS',
                'Zero-ops, fast start',
                '1B+ vectors',
              ],
              [
                'Weaviate',
                'Self-host/Cloud',
                'Hybrid search, GraphQL',
                '100M+ vectors',
              ],
              [
                'Qdrant',
                'Self-host/Cloud',
                'Filtering, performance',
                '100M+ vectors',
              ],
              ['Milvus', 'Self-host', 'Large scale, GPU', '1B+ vectors'],
              ['Chroma', 'Embedded', 'Prototyping, local dev', '1M vectors'],
              [
                'pgvector',
                'Postgres extension',
                'Existing Postgres stack',
                '10M vectors',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Feature Comparison">
          <ComparisonTable
            headers={[
              'Feature',
              'Pinecone',
              'Weaviate',
              'Qdrant',
              'Milvus',
              'pgvector',
            ]}
            rows={[
              ['Hybrid Search', '✓', '✓', '✓', '✓', 'Limited'],
              ['Filtering', '✓', '✓', '✓ (Best)', '✓', '✓'],
              [
                'Multi-tenancy',
                'Namespaces',
                '✓',
                'Collections',
                'Partitions',
                'Schemas',
              ],
              ['GPU Acceleration', '✗', '✗', '✗', '✓', '✗'],
              ['Managed Cloud', '✓', '✓', '✓', 'Zilliz', '✗'],
              ['Open Source', '✗', '✓', '✓', '✓', '✓'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Performance Benchmarks">
        <SubSection title="Query Latency (P99)">
          <ComparisonTable
            headers={['Database', '1M vectors', '10M vectors', '100M vectors']}
            rows={[
              ['Pinecone', '5ms', '8ms', '15ms'],
              ['Qdrant', '3ms', '6ms', '12ms'],
              ['Weaviate', '4ms', '10ms', '20ms'],
              ['Milvus', '5ms', '8ms', '10ms'],
              ['pgvector', '10ms', '50ms', '200ms+'],
            ]}
          />
          <p className="text-sm text-slate-500 mt-2">
            * Benchmarks with 1536-dim vectors, top-10 retrieval, HNSW index
          </p>
        </SubSection>

        <SubSection title="Throughput (QPS)">
          <ComparisonTable
            headers={['Database', 'Single Node', 'Clustered']}
            rows={[
              ['Pinecone', '1,000+', '10,000+'],
              ['Qdrant', '2,000+', '20,000+'],
              ['Weaviate', '1,500+', '15,000+'],
              ['Milvus', '1,000+', '50,000+'],
              ['pgvector', '500', 'N/A'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Selection Guide">
        <SubSection title="Choose Pinecone If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>You want zero operational overhead</li>
            <li>You're building a startup MVP</li>
            <li>You need serverless scaling</li>
            <li>Budget is flexible for managed services</li>
          </ul>
        </SubSection>

        <SubSection title="Choose Qdrant If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>You need complex filtering with vectors</li>
            <li>Performance is critical</li>
            <li>You want self-hosting flexibility</li>
            <li>You prefer Rust-based reliability</li>
          </ul>
        </SubSection>

        <SubSection title="Choose Weaviate If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>You need hybrid (vector + keyword) search</li>
            <li>You want built-in vectorization modules</li>
            <li>GraphQL API is preferred</li>
            <li>You need multi-modal support</li>
          </ul>
        </SubSection>

        <SubSection title="Choose Milvus If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>You're operating at massive scale (1B+ vectors)</li>
            <li>You need GPU acceleration</li>
            <li>You have dedicated infrastructure team</li>
            <li>You want maximum control</li>
          </ul>
        </SubSection>

        <SubSection title="Choose pgvector If">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>You already use PostgreSQL</li>
            <li>Scale is moderate (&lt;10M vectors)</li>
            <li>You want to minimize new infrastructure</li>
            <li>ACID transactions are required</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Production Considerations">
        <SubSection title="Indexing Strategies">
          <ComparisonTable
            headers={[
              'Index Type',
              'Build Time',
              'Query Speed',
              'Memory',
              'Accuracy',
            ]}
            rows={[
              ['Flat (Brute Force)', 'Fast', 'Slow', 'Low', '100%'],
              ['IVF', 'Medium', 'Fast', 'Medium', '95-99%'],
              ['HNSW', 'Slow', 'Very Fast', 'High', '95-99%'],
              ['PQ', 'Medium', 'Fast', 'Very Low', '90-95%'],
            ]}
          />
          <InfoBox type="tip" title="HNSW for Production">
            HNSW (Hierarchical Navigable Small World) is the recommended index
            for most production RAG systems. It offers the best query speed with
            high accuracy.
          </InfoBox>
        </SubSection>

        <SubSection title="Operational Best Practices">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Backup strategy:</strong>{' '}
              Regular snapshots, cross-region replication
            </li>
            <li>
              <strong className="text-slate-200">Monitoring:</strong> Query
              latency, index health, memory usage
            </li>
            <li>
              <strong className="text-slate-200">Scaling:</strong> Plan for 2x
              expected capacity
            </li>
            <li>
              <strong className="text-slate-200">Updates:</strong> Batch updates
              during low-traffic periods
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          The right vector database depends on your scale, operational
          capabilities, and specific requirements. For most teams starting with
          RAG, Pinecone or Qdrant Cloud offer the fastest path to production.
          For large-scale deployments with dedicated infrastructure teams,
          Milvus provides maximum flexibility and performance.
        </p>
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
              Building RAG Pipelines That Scale →
            </a>
          </li>
          <li>
            <a href="/kb/rag" className="text-blue-400 hover:text-blue-300">
              RAG Systems Deep Dive →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
