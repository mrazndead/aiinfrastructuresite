import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  CodeBlock,
} from '@/components/kb/ContentSection'
import { generateCanonicalUrl } from '@/components/kb/SEO'

export const Route = createFileRoute(
  '/_public/blog/building-rag-pipelines-scale',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title: 'Building RAG Pipelines That Scale to Millions of Documents',
      },
      {
        name: 'description',
        content:
          'Architecture patterns and best practices for enterprise-scale retrieval-augmented generation systems.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/building-rag-pipelines-scale'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Building RAG Pipelines That Scale to Millions of Documents"
      description="Architecture patterns and best practices for enterprise-scale retrieval-augmented generation systems."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 22, 2024</span>
          <span>•</span>
          <span>18 min read</span>
          <span>•</span>
          <span>AI Infrastructure Team</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['RAG', 'Scale', 'Architecture'].map((tag) => (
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
          Retrieval-Augmented Generation (RAG) has become the standard approach
          for building AI systems that need access to private or up-to-date
          information. While simple RAG implementations work well for small
          document collections, scaling to millions of documents introduces
          significant architectural challenges.
        </p>
        <p>
          This guide covers the architecture patterns, infrastructure choices,
          and operational practices needed to build RAG systems that scale
          reliably to enterprise workloads.
        </p>
      </ContentSection>

      <ContentSection title="RAG Architecture at Scale">
        <SubSection title="The Scaling Challenge">
          <p>
            As document collections grow, several challenges emerge that simple
            RAG architectures cannot handle:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Ingestion Throughput:</strong>{' '}
              Processing millions of documents requires parallel, fault-tolerant
              pipelines.
            </li>
            <li>
              <strong className="text-slate-200">Query Latency:</strong> Vector
              search over billions of embeddings must remain fast.
            </li>
            <li>
              <strong className="text-slate-200">Freshness:</strong> Keeping
              embeddings synchronized with source documents.
            </li>
            <li>
              <strong className="text-slate-200">Quality:</strong> Maintaining
              retrieval precision as the corpus grows.
            </li>
            <li>
              <strong className="text-slate-200">Cost:</strong> Embedding
              generation and storage costs scale with document count.
            </li>
          </ul>
        </SubSection>

        <SubSection title="Reference Architecture">
          <p>
            A production RAG system at scale typically consists of these
            components:
          </p>
          <ComparisonTable
            headers={['Component', 'Purpose', 'Scale Considerations']}
            rows={[
              [
                'Document Ingestion',
                'Parse, chunk, embed documents',
                'Parallel workers, queue-based',
              ],
              [
                'Vector Store',
                'Store and search embeddings',
                'Sharding, replication, caching',
              ],
              [
                'Metadata Store',
                'Document metadata, permissions',
                'Fast filtering, joins',
              ],
              [
                'Query Service',
                'Orchestrate retrieval and generation',
                'Stateless, horizontally scalable',
              ],
              [
                'LLM Service',
                'Generate responses from context',
                'GPU scaling, batching',
              ],
              [
                'Cache Layer',
                'Cache frequent queries/embeddings',
                'TTL management, invalidation',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Document Ingestion Pipeline">
        <SubSection title="Pipeline Architecture">
          <p>
            A robust ingestion pipeline handles documents from multiple sources
            with fault tolerance and observability.
          </p>
          <CodeBlock title="Ingestion Pipeline Flow">
            {`Source Documents
       │
       ▼
┌─────────────────┐
│  Message Queue  │  (Kafka, SQS, Pub/Sub)
│  (Fan-out)      │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌───────┐ ┌───────┐
│Worker │ │Worker │  (Parallel processing)
│  1    │ │  N    │
└───┬───┘ └───┬───┘
    │         │
    ▼         ▼
┌─────────────────┐
│   Chunking &    │
│   Embedding     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Vector Store   │
│  + Metadata     │
└─────────────────┘`}
          </CodeBlock>
        </SubSection>

        <SubSection title="Chunking Strategies">
          <p>
            Chunking strategy significantly impacts retrieval quality. Different
            document types require different approaches.
          </p>
          <ComparisonTable
            headers={['Strategy', 'Best For', 'Chunk Size']}
            rows={[
              ['Fixed-size', 'Homogeneous content', '512-1024 tokens'],
              ['Semantic', 'Varied content', 'Variable, sentence-based'],
              [
                'Recursive',
                'Structured documents',
                'Hierarchical, preserves structure',
              ],
              ['Document-aware', 'PDFs, HTML', 'Respects document structure'],
              ['Sliding window', 'Context preservation', 'Overlapping chunks'],
            ]}
          />
          <InfoBox type="tip" title="Chunk Overlap">
            Use 10-20% overlap between chunks to preserve context at boundaries.
            This improves retrieval quality for queries that span chunk
            boundaries.
          </InfoBox>
        </SubSection>

        <SubSection title="Embedding Generation">
          <p>
            At scale, embedding generation becomes a significant bottleneck and
            cost center.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Batch Processing:</strong>{' '}
              Process embeddings in batches of 32-128 for GPU efficiency.
            </li>
            <li>
              <strong className="text-slate-200">Model Selection:</strong>{' '}
              Balance quality vs speed. E5-large-v2 offers good tradeoffs.
            </li>
            <li>
              <strong className="text-slate-200">GPU Utilization:</strong> Use
              dedicated embedding services with GPU batching.
            </li>
            <li>
              <strong className="text-slate-200">Caching:</strong> Cache
              embeddings for frequently accessed documents.
            </li>
          </ul>
          <ComparisonTable
            headers={['Model', 'Dimensions', 'Speed', 'Quality']}
            rows={[
              ['text-embedding-3-small', '1536', 'Fast', 'Good'],
              ['text-embedding-3-large', '3072', 'Medium', 'Excellent'],
              ['E5-large-v2', '1024', 'Fast', 'Very Good'],
              ['BGE-large', '1024', 'Fast', 'Very Good'],
              ['Cohere embed-v3', '1024', 'Fast', 'Excellent'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Vector Store Architecture">
        <SubSection title="Choosing a Vector Database">
          <p>
            The vector database is the heart of your RAG system. Choose based on
            your scale and operational requirements.
          </p>
          <ComparisonTable
            headers={['Database', 'Max Vectors', 'Strengths', 'Deployment']}
            rows={[
              ['Pinecone', '1B+', 'Managed, easy scaling', 'Fully managed'],
              [
                'Weaviate',
                '100M+',
                'Hybrid search, modules',
                'Self-hosted or cloud',
              ],
              [
                'Qdrant',
                '100M+',
                'Performance, filtering',
                'Self-hosted or cloud',
              ],
              ['Milvus', '1B+', 'GPU acceleration, scale', 'Self-hosted'],
              ['pgvector', '10M', 'PostgreSQL integration', 'Self-hosted'],
            ]}
          />
        </SubSection>

        <SubSection title="Indexing Strategies">
          <p>
            Different index types offer different tradeoffs between speed,
            accuracy, and memory usage.
          </p>
          <ComparisonTable
            headers={['Index Type', 'Speed', 'Recall', 'Memory']}
            rows={[
              ['Flat (Brute Force)', 'Slow', '100%', 'Low'],
              ['IVF', 'Fast', '95-99%', 'Medium'],
              ['HNSW', 'Very Fast', '95-99%', 'High'],
              ['PQ (Product Quantization)', 'Fast', '90-95%', 'Very Low'],
              ['IVF-PQ', 'Fast', '90-95%', 'Low'],
            ]}
          />
          <InfoBox type="info" title="HNSW Recommendation">
            For most production workloads, HNSW provides the best balance of
            speed and accuracy. Use IVF-PQ when memory is constrained.
          </InfoBox>
        </SubSection>

        <SubSection title="Sharding and Replication">
          <p>
            At scale, you'll need to distribute your vector store across
            multiple nodes.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Horizontal Sharding:</strong>{' '}
              Distribute vectors across shards by document ID or tenant.
            </li>
            <li>
              <strong className="text-slate-200">Replication:</strong> Replicate
              shards for availability and read scaling.
            </li>
            <li>
              <strong className="text-slate-200">Query Routing:</strong> Route
              queries to appropriate shards based on filters.
            </li>
            <li>
              <strong className="text-slate-200">Scatter-Gather:</strong> For
              global queries, scatter to all shards and merge results.
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Query Pipeline Optimization">
        <SubSection title="Multi-Stage Retrieval">
          <p>
            For large corpora, multi-stage retrieval improves both speed and
            quality.
          </p>
          <CodeBlock title="Multi-Stage Retrieval Pipeline">
            {`Query
  │
  ▼
┌─────────────────┐
│ Stage 1: Coarse │  Retrieve top-1000 candidates
│ (Fast, ANN)     │  using approximate search
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Stage 2: Filter │  Apply metadata filters
│ (Permissions,   │  (tenant, date, type)
│  Date, Type)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Stage 3: Rerank │  Cross-encoder reranking
│ (Precise)       │  for top-100 candidates
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Stage 4: Select │  Return top-k for LLM
│ (Top-K)         │  context window
└─────────────────┘`}
          </CodeBlock>
        </SubSection>

        <SubSection title="Hybrid Search">
          <p>
            Combining vector search with keyword search improves retrieval for
            queries with specific terms.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">BM25 + Vector:</strong> Classic
              hybrid approach. Good for technical content.
            </li>
            <li>
              <strong className="text-slate-200">
                Reciprocal Rank Fusion:
              </strong>{' '}
              Merge rankings from multiple retrievers.
            </li>
            <li>
              <strong className="text-slate-200">Learned Sparse:</strong> SPLADE
              and similar models for learned keyword matching.
            </li>
          </ul>
          <InfoBox type="tip" title="Hybrid Weighting">
            Start with 70% vector, 30% keyword weighting. Tune based on your
            query patterns and evaluation results.
          </InfoBox>
        </SubSection>

        <SubSection title="Query Expansion">
          <p>
            Expand queries to improve recall for ambiguous or short queries.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">HyDE:</strong> Generate
              hypothetical documents to expand query context.
            </li>
            <li>
              <strong className="text-slate-200">Multi-Query:</strong> Generate
              multiple query variations and merge results.
            </li>
            <li>
              <strong className="text-slate-200">Query Decomposition:</strong>{' '}
              Break complex queries into sub-queries.
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Caching Strategies">
        <SubSection title="What to Cache">
          <p>Strategic caching can dramatically reduce latency and cost.</p>
          <ComparisonTable
            headers={['Cache Type', 'Hit Rate', 'Impact', 'TTL']}
            rows={[
              ['Query embeddings', 'Medium', 'Reduce embedding calls', '24h'],
              ['Retrieval results', 'Low-Medium', 'Skip vector search', '1h'],
              ['LLM responses', 'Low', 'Skip generation', '15m'],
              ['Document chunks', 'High', 'Reduce storage reads', '24h'],
            ]}
          />
        </SubSection>

        <SubSection title="Semantic Caching">
          <p>
            For LLM responses, semantic caching matches similar queries to
            cached responses.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Embedding Similarity:</strong>{' '}
              Cache responses keyed by query embedding.
            </li>
            <li>
              <strong className="text-slate-200">Threshold Tuning:</strong> Set
              similarity threshold to balance hit rate vs accuracy.
            </li>
            <li>
              <strong className="text-slate-200">Context Awareness:</strong>{' '}
              Include retrieved context in cache key for accuracy.
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Evaluation and Monitoring">
        <SubSection title="Retrieval Metrics">
          <p>
            Measure retrieval quality to identify issues before they impact
            users.
          </p>
          <ComparisonTable
            headers={['Metric', 'What It Measures', 'Target']}
            rows={[
              ['Recall@K', 'Relevant docs in top-K', '>90%'],
              ['Precision@K', 'Precision of top-K results', '>70%'],
              ['MRR', 'Rank of first relevant result', '>0.8'],
              ['NDCG', 'Ranking quality', '>0.85'],
              ['Latency P99', 'Query latency', '<200ms'],
            ]}
          />
        </SubSection>

        <SubSection title="End-to-End Evaluation">
          <p>Evaluate the complete RAG pipeline, not just retrieval.</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Answer Relevance:</strong> Does
              the response answer the question?
            </li>
            <li>
              <strong className="text-slate-200">Faithfulness:</strong> Is the
              response grounded in retrieved context?
            </li>
            <li>
              <strong className="text-slate-200">Context Relevance:</strong> Is
              the retrieved context relevant to the query?
            </li>
            <li>
              <strong className="text-slate-200">Hallucination Rate:</strong>{' '}
              How often does the LLM generate unsupported claims?
            </li>
          </ul>
          <InfoBox type="info" title="Evaluation Frameworks">
            Use frameworks like RAGAS, TruLens, or custom eval pipelines to
            automate evaluation. Run evals on every deployment.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Cost Optimization">
        <SubSection title="Cost Breakdown">
          <p>
            Understanding where costs come from helps prioritize optimization
            efforts.
          </p>
          <ComparisonTable
            headers={['Component', 'Cost Driver', 'Optimization']}
            rows={[
              [
                'Embedding Generation',
                'API calls or GPU',
                'Batch, cache, smaller models',
              ],
              ['Vector Storage', 'Memory/storage', 'Quantization, tiering'],
              ['LLM Generation', 'Tokens', 'Caching, smaller context'],
              ['Compute', 'Query processing', 'Efficient indexing, caching'],
            ]}
          />
        </SubSection>

        <SubSection title="Optimization Strategies">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Embedding Quantization:
              </strong>{' '}
              Use int8 or binary quantization for 4-8x storage reduction.
            </li>
            <li>
              <strong className="text-slate-200">Tiered Storage:</strong> Keep
              hot data in memory, cold data on disk.
            </li>
            <li>
              <strong className="text-slate-200">Context Compression:</strong>{' '}
              Summarize or compress retrieved context before LLM.
            </li>
            <li>
              <strong className="text-slate-200">Smaller Models:</strong> Use
              smaller embedding models for initial retrieval.
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          Building RAG systems that scale to millions of documents requires
          careful attention to every component of the pipeline. The key
          principles are:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-400 mt-4">
          <li>Design for horizontal scaling from the start</li>
          <li>Use multi-stage retrieval for quality at scale</li>
          <li>Implement comprehensive caching</li>
          <li>Monitor retrieval quality, not just latency</li>
          <li>Optimize costs through quantization and tiering</li>
        </ul>
        <p className="mt-4">
          Start simple, measure everything, and scale incrementally based on
          real usage patterns.
        </p>
      </ContentSection>

      {/* Related Posts */}
      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/vector-databases-production-rag"
              className="text-blue-400 hover:text-blue-300"
            >
              Vector Databases for Production RAG →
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
