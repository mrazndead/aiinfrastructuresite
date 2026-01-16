import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'
import {
  FlowDiagram,
  PipelineDiagram,
  NetworkTopology,
  DataFlowDiagram,
  ComparisonDiagram,
  HierarchyDiagram,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/rag')({
  component: RAGPage,
})

function RAGPage() {
  return (
    <Layout
      title="Retrieval-Augmented Generation"
      description="Build RAG systems from simple to enterprise-grade. Chunking, embeddings, vector databases, and evaluation."
      breadcrumb="RAG Systems"
    >
      <ContentSection title="RAG Architecture Overview">
        <p>
          RAG combines the knowledge stored in your documents with the reasoning
          capabilities of LLMs. Instead of fine-tuning models on your data, you
          retrieve relevant context at query time.
        </p>

        <DataFlowDiagram
          title="RAG System Architecture"
          description="Interactive view of how data flows through a RAG system. Hover over components to learn more."
          nodes={[
            {
              id: 'docs',
              label: 'Documents',
              description:
                'Source documents: PDFs, web pages, databases, APIs. The knowledge base for your RAG system.',
              icon: 'storage',
              position: { x: 20, y: 30 },
              color: 'blue',
            },
            {
              id: 'chunker',
              label: 'Chunker',
              description:
                'Splits documents into smaller pieces optimized for embedding and retrieval.',
              icon: 'cpu',
              position: { x: 150, y: 30 },
              color: 'indigo',
            },
            {
              id: 'embedder',
              label: 'Embedder',
              description:
                'Converts text chunks into dense vector representations capturing semantic meaning.',
              icon: 'ai',
              position: { x: 280, y: 30 },
              color: 'violet',
            },
            {
              id: 'vectordb',
              label: 'Vector DB',
              description:
                'Stores embeddings with metadata for fast similarity search.',
              icon: 'database',
              position: { x: 410, y: 30 },
              color: 'emerald',
            },
            {
              id: 'query',
              label: 'User Query',
              description:
                "The user's question or request that needs to be answered.",
              icon: 'users',
              position: { x: 20, y: 180 },
              color: 'cyan',
            },
            {
              id: 'queryembed',
              label: 'Query Embed',
              description:
                'Embeds the user query using the same model as document embedding.',
              icon: 'ai',
              position: { x: 150, y: 180 },
              color: 'violet',
            },
            {
              id: 'retriever',
              label: 'Retriever',
              description:
                'Finds the most relevant chunks using vector similarity search.',
              icon: 'search',
              position: { x: 280, y: 180 },
              color: 'amber',
            },
            {
              id: 'reranker',
              label: 'Reranker',
              description:
                'Re-scores retrieved results for better precision using a cross-encoder.',
              icon: 'fast',
              position: { x: 280, y: 260 },
              color: 'rose',
            },
            {
              id: 'llm',
              label: 'LLM',
              description:
                'Generates the final response using retrieved context and the user query.',
              icon: 'ai',
              position: { x: 410, y: 180 },
              color: 'blue',
            },
          ]}
          edges={[
            { from: 'docs', to: 'chunker', label: 'Raw text' },
            { from: 'chunker', to: 'embedder', label: 'Chunks' },
            {
              from: 'embedder',
              to: 'vectordb',
              label: 'Vectors',
              animated: true,
            },
            { from: 'query', to: 'queryembed', animated: true },
            { from: 'queryembed', to: 'retriever' },
            { from: 'vectordb', to: 'retriever', label: 'Search' },
            { from: 'retriever', to: 'reranker' },
            { from: 'reranker', to: 'llm', label: 'Top-K' },
            { from: 'query', to: 'llm', label: 'Original query' },
          ]}
          height={360}
        />

        <SubSection title="Why RAG Over Fine-Tuning?">
          <ComparisonDiagram
            title="RAG vs Fine-Tuning"
            description="Compare the two main approaches to adding domain knowledge to LLMs."
            options={[
              {
                id: 'rag',
                label: 'RAG',
                description: 'Retrieve context at query time',
                color: 'emerald',
              },
              {
                id: 'finetune',
                label: 'Fine-Tuning',
                description: 'Train model on your data',
                color: 'amber',
              },
            ]}
            items={[
              {
                feature: 'Data Freshness',
                values: {
                  rag: 'Real-time updates',
                  finetune: 'Requires retraining',
                },
              },
              {
                feature: 'Setup Cost',
                values: { rag: '$100s-$1,000s', finetune: '$1,000s-$10,000s' },
              },
              {
                feature: 'Time to Deploy',
                values: { rag: 'Hours to days', finetune: 'Days to weeks' },
              },
              {
                feature: 'Hallucination Control',
                values: {
                  rag: 'Can cite sources',
                  finetune: 'Harder to verify',
                },
              },
              {
                feature: 'Domain Adaptation',
                values: { rag: 'Good for facts', finetune: 'Better for style' },
              },
              {
                feature: 'Maintenance',
                values: { rag: 'Update documents', finetune: 'Retrain models' },
              },
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Chunking Strategies">
        <p>
          Chunking is how you split documents into pieces for embedding. Poor
          chunking is the #1 cause of bad RAG performance.
        </p>

        <FlowDiagram
          title="Chunking Pipeline"
          description="How documents are processed into retrievable chunks."
          steps={[
            {
              id: 'load',
              label: 'Load Document',
              description:
                'Parse the document format (PDF, HTML, Markdown) and extract raw text content.',
              icon: 'document',
              color: 'blue',
            },
            {
              id: 'clean',
              label: 'Clean & Normalize',
              description:
                'Remove noise, fix encoding, normalize whitespace, and handle special characters.',
              icon: 'fast',
              color: 'indigo',
            },
            {
              id: 'split',
              label: 'Split into Chunks',
              description:
                'Divide text using your chosen strategy: fixed size, recursive, semantic, or sentence-based.',
              icon: 'cpu',
              color: 'violet',
            },
            {
              id: 'enrich',
              label: 'Enrich Metadata',
              description:
                'Add source info, section headers, page numbers, and other metadata for filtering.',
              icon: 'database',
              color: 'emerald',
            },
            {
              id: 'embed',
              label: 'Generate Embeddings',
              description:
                'Convert each chunk to a vector representation using your embedding model.',
              icon: 'ai',
              color: 'cyan',
            },
          ]}
          direction="horizontal"
          animated={true}
        />

        <SubSection title="Chunking Methods">
          <ComparisonTable
            headers={['Method', 'Description', 'Best For', 'Chunk Size']}
            rows={[
              [
                'Fixed size',
                'Split by character/token count',
                'Simple docs',
                '512-1024 tokens',
              ],
              [
                'Recursive',
                'Split by separators (\\n\\n, \\n, .)',
                'General text',
                '512-1024 tokens',
              ],
              [
                'Semantic',
                'Split by meaning/topic shifts',
                'Long documents',
                'Variable',
              ],
              [
                'Sentence',
                'Split by sentences',
                'Q&A, support',
                '1-5 sentences',
              ],
              [
                'Document',
                'Keep whole documents',
                'Short docs',
                'Full document',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Chunk Size Guidelines">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Too small (&lt;256 tokens):
              </strong>{' '}
              Loses context, fragments meaning
            </li>
            <li>
              <strong className="text-slate-200">
                Too large (&gt;2048 tokens):
              </strong>{' '}
              Dilutes relevance, wastes context window
            </li>
            <li>
              <strong className="text-slate-200">Sweet spot:</strong> 512-1024
              tokens for most use cases
            </li>
            <li>
              <strong className="text-slate-200">Overlap:</strong> 10-20%
              overlap prevents cutting mid-thought
            </li>
          </ul>

          <InfoBox type="tip" title="Chunking Rule of Thumb">
            Each chunk should be able to answer a question on its own. If a
            chunk requires context from another chunk to make sense, your chunks
            are too small or poorly bounded.
          </InfoBox>
        </SubSection>

        <SubSection title="Advanced Chunking">
          <HierarchyDiagram
            title="Hierarchical Chunking Structure"
            description="Parent-child relationships for better context. Click to expand/collapse."
            root={{
              id: 'doc',
              label: 'Document',
              description:
                'The full document serves as the root of the hierarchy.',
              icon: 'folder',
              color: 'blue',
              children: [
                {
                  id: 'section1',
                  label: 'Section 1 (Parent - 2048 tokens)',
                  description:
                    'Large parent chunk containing multiple paragraphs. Retrieved when child matches need more context.',
                  icon: 'folder',
                  color: 'indigo',
                  children: [
                    {
                      id: 'para1-1',
                      label: 'Paragraph 1.1 (256 tokens)',
                      description:
                        'Small child chunk optimized for precise retrieval.',
                      icon: 'file',
                      color: 'emerald',
                    },
                    {
                      id: 'para1-2',
                      label: 'Paragraph 1.2 (256 tokens)',
                      description: 'Another child chunk in the same section.',
                      icon: 'file',
                      color: 'emerald',
                    },
                    {
                      id: 'para1-3',
                      label: 'Paragraph 1.3 (256 tokens)',
                      description: 'Third child chunk with specific details.',
                      icon: 'file',
                      color: 'emerald',
                    },
                  ],
                },
                {
                  id: 'section2',
                  label: 'Section 2 (Parent - 2048 tokens)',
                  description:
                    'Second major section with its own child chunks.',
                  icon: 'folder',
                  color: 'indigo',
                  children: [
                    {
                      id: 'para2-1',
                      label: 'Paragraph 2.1 (256 tokens)',
                      description: 'Child chunk from section 2.',
                      icon: 'file',
                      color: 'emerald',
                    },
                    {
                      id: 'para2-2',
                      label: 'Paragraph 2.2 (256 tokens)',
                      description: 'Another child chunk from section 2.',
                      icon: 'file',
                      color: 'emerald',
                    },
                  ],
                },
              ],
            }}
            defaultExpanded={true}
          />
          <p className="text-sm text-slate-500 mt-2">
            Strategy: Search on child chunks for precision, retrieve parent for
            context.
          </p>
        </SubSection>
      </ContentSection>

      <ContentSection title="Embedding Models">
        <p>
          Embeddings convert text into vectors that capture semantic meaning.
          The embedding model significantly impacts retrieval quality.
        </p>

        <SubSection title="Embedding Model Comparison">
          <ComparisonTable
            headers={[
              'Model',
              'Dimensions',
              'Max Tokens',
              'MTEB Score',
              'Cost',
            ]}
            rows={[
              [
                'OpenAI text-embedding-3-large',
                '3072',
                '8191',
                '64.6',
                '$0.13/1M',
              ],
              [
                'OpenAI text-embedding-3-small',
                '1536',
                '8191',
                '62.3',
                '$0.02/1M',
              ],
              ['Cohere embed-v3', '1024', '512', '64.5', '$0.10/1M'],
              ['Voyage-2', '1024', '4000', '64.8', '$0.10/1M'],
              ['BGE-large-en-v1.5', '1024', '512', '63.5', 'Free (self-host)'],
              ['E5-large-v2', '1024', '512', '62.0', 'Free (self-host)'],
              ['GTE-large', '1024', '512', '63.1', 'Free (self-host)'],
            ]}
          />
        </SubSection>

        <SubSection title="Embedding Best Practices">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Match query and document models:
              </strong>{' '}
              Use same model for both
            </li>
            <li>
              <strong className="text-slate-200">Normalize vectors:</strong>{' '}
              Most DBs expect unit vectors
            </li>
            <li>
              <strong className="text-slate-200">Batch requests:</strong> Embed
              multiple texts per API call
            </li>
            <li>
              <strong className="text-slate-200">Cache embeddings:</strong>{' '}
              Don't re-embed unchanged documents
            </li>
            <li>
              <strong className="text-slate-200">Consider dimensions:</strong>{' '}
              Higher dims = better quality, more storage
            </li>
          </ul>

          <InfoBox type="warning" title="Embedding Lock-in">
            Changing embedding models requires re-embedding all documents.
            Choose carefully and benchmark on your data before committing.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Vector Databases">
        <p>
          Vector databases store embeddings and enable fast similarity search.
          The choice depends on scale, features, and operational requirements.
        </p>

        <SubSection title="Vector Database Comparison">
          <ComparisonTable
            headers={['Database', 'Type', 'Scale', 'Best For']}
            rows={[
              ['Pinecone', 'Managed', '1B+ vectors', 'Serverless, zero-ops'],
              [
                'Weaviate',
                'Self-host/Cloud',
                '100M+ vectors',
                'Hybrid search, GraphQL',
              ],
              [
                'Qdrant',
                'Self-host/Cloud',
                '100M+ vectors',
                'Filtering, Rust performance',
              ],
              [
                'Milvus',
                'Self-host',
                '1B+ vectors',
                'Large scale, GPU support',
              ],
              ['Chroma', 'Embedded', '1M vectors', 'Local dev, prototyping'],
              [
                'pgvector',
                'Postgres ext',
                '10M vectors',
                'Existing Postgres stack',
              ],
              ['FAISS', 'Library', '1B+ vectors', 'Research, custom solutions'],
            ]}
          />
        </SubSection>

        <SubSection title="Selection Criteria">
          <DiagramBlock
            title="Vector DB Decision Tree"
            description="Choose based on your primary constraint."
          >
            <pre className="text-xs">
              {`START: What's your scale?
│
├─► < 1M vectors (small)
│   ├─► Already using Postgres? → pgvector
│   ├─► Local development? → Chroma
│   └─► Simple managed? → Pinecone Starter
│
├─► 1M - 100M vectors (medium)
│   ├─► Zero ops priority? → Pinecone
│   ├─► Hybrid search needed? → Weaviate
│   ├─► Complex filtering? → Qdrant
│   └─► Self-host required? → Qdrant or Weaviate
│
└─► > 100M vectors (large)
    ├─► Managed preferred? → Pinecone Enterprise
    ├─► GPU acceleration? → Milvus
    └─► Maximum control? → FAISS + custom`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Index Types">
          <ComparisonTable
            headers={['Index', 'Speed', 'Accuracy', 'Memory', 'Use Case']}
            rows={[
              ['Flat (brute force)', 'Slow', '100%', 'Low', '< 10K vectors'],
              ['IVF', 'Fast', '95-99%', 'Medium', '100K-10M vectors'],
              ['HNSW', 'Very fast', '95-99%', 'High', 'Most production use'],
              [
                'PQ (Product Quantization)',
                'Fast',
                '90-95%',
                'Very low',
                'Memory constrained',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Hybrid Search">
        <p>
          Combining vector search with keyword search (BM25) often outperforms
          either alone. This is especially important for queries with specific
          terms, names, or codes.
        </p>

        <NetworkTopology
          title="Hybrid Search Architecture"
          description="Combine dense and sparse retrieval for better results. Hover to explore each component."
          nodes={[
            {
              id: 'query',
              label: 'Query',
              description:
                "The user's search query to be processed by both retrieval methods.",
              icon: 'users',
              x: 20,
              y: 120,
              color: 'blue',
            },
            {
              id: 'dense',
              label: 'Vector Search',
              description:
                'Dense retrieval using embeddings. Good for semantic similarity and meaning.',
              icon: 'search',
              x: 180,
              y: 50,
              color: 'indigo',
            },
            {
              id: 'sparse',
              label: 'BM25 Search',
              description:
                'Sparse retrieval using keyword matching. Good for exact terms and names.',
              icon: 'search',
              x: 180,
              y: 190,
              color: 'violet',
            },
            {
              id: 'fusion',
              label: 'RRF Fusion',
              description:
                'Reciprocal Rank Fusion combines results from both methods without score normalization.',
              icon: 'cpu',
              x: 340,
              y: 120,
              color: 'amber',
            },
            {
              id: 'results',
              label: 'Combined Results',
              description:
                'Final ranked list combining the strengths of both retrieval methods.',
              icon: 'database',
              x: 480,
              y: 120,
              color: 'emerald',
            },
          ]}
          connections={[
            { from: 'query', to: 'dense', animated: true },
            { from: 'query', to: 'sparse', animated: true },
            { from: 'dense', to: 'fusion', label: 'Top 100' },
            { from: 'sparse', to: 'fusion', label: 'Top 100' },
            { from: 'fusion', to: 'results', label: 'Top 10' },
          ]}
          height={280}
        />

        <SubSection title="When to Use Hybrid Search">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Exact matches matter:</strong>{' '}
              Product codes, names, IDs
            </li>
            <li>
              <strong className="text-slate-200">Technical content:</strong>{' '}
              Code, APIs, specifications
            </li>
            <li>
              <strong className="text-slate-200">Mixed queries:</strong> Some
              semantic, some keyword-based
            </li>
            <li>
              <strong className="text-slate-200">Fallback needed:</strong> When
              vector search misses obvious matches
            </li>
          </ul>

          <InfoBox type="info" title="RRF Formula">
            Reciprocal Rank Fusion: score = Σ 1/(k + rank_i) where k is
            typically 60. This balances results from both retrieval methods
            without requiring score normalization.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Advanced RAG Patterns">
        <SubSection title="Query Transformation">
          <p>Transform user queries before retrieval to improve results.</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Query expansion:</strong>{' '}
              Generate multiple query variations
            </li>
            <li>
              <strong className="text-slate-200">HyDE:</strong> Generate
              hypothetical answer, embed that instead
            </li>
            <li>
              <strong className="text-slate-200">Step-back prompting:</strong>{' '}
              Ask broader question first
            </li>
            <li>
              <strong className="text-slate-200">Query decomposition:</strong>{' '}
              Break complex queries into sub-queries
            </li>
          </ul>
        </SubSection>

        <SubSection title="Re-ranking">
          <p>
            Use a cross-encoder to re-score retrieved results for better
            precision.
          </p>

          <PipelineDiagram
            title="Two-Stage Retrieval Pipeline"
            description="Fast retrieval followed by accurate re-ranking. Watch the pipeline progress."
            stages={[
              {
                id: 'query',
                label: 'Query',
                description: 'User submits a search query to the RAG system.',
                duration: 'Input',
              },
              {
                id: 'retrieve',
                label: 'Vector Search',
                description:
                  'Fast bi-encoder retrieves top 100 candidates using approximate nearest neighbor search.',
                duration: '~50ms',
                substeps: ['Embed query', 'ANN search'],
              },
              {
                id: 'rerank',
                label: 'Re-rank',
                description:
                  'Cross-encoder scores each candidate against the query for precise relevance.',
                duration: '~200ms',
                substeps: ['Score pairs', 'Sort by score'],
              },
              {
                id: 'filter',
                label: 'Filter',
                description:
                  'Apply business rules, deduplication, and diversity filters.',
                duration: '~10ms',
                substeps: ['Dedupe', 'Diversity'],
              },
              {
                id: 'return',
                label: 'Top 10',
                description:
                  'Return the final top 10 most relevant results to the LLM.',
                duration: 'Output',
              },
            ]}
            autoPlay={true}
            loop={true}
          />

          <ComparisonTable
            headers={['Re-ranker', 'Quality', 'Speed', 'Cost']}
            rows={[
              ['Cohere Rerank', 'Excellent', 'Fast', '$1/1K queries'],
              ['BGE Reranker', 'Good', 'Medium', 'Free (self-host)'],
              ['Cross-encoder (ms-marco)', 'Good', 'Slow', 'Free (self-host)'],
              ['LLM-based', 'Excellent', 'Very slow', 'High'],
            ]}
          />
        </SubSection>

        <SubSection title="Multi-hop RAG">
          <p>
            For complex questions requiring information from multiple documents.
          </p>
          <DiagramBlock
            title="Multi-hop Retrieval"
            description="Iteratively retrieve and reason."
          >
            <pre className="text-xs">
              {`Question: "What was the revenue impact of the product 
           launched by the CEO hired in 2022?"

Step 1: Retrieve → "CEO hired in 2022 was Jane Smith"
Step 2: Retrieve → "Jane Smith launched Product X in 2023"
Step 3: Retrieve → "Product X generated $50M in 2024"
Step 4: Synthesize → "The revenue impact was $50M"`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Evaluation & Hallucination Control">
        <SubSection title="RAG Evaluation Metrics">
          <ComparisonTable
            headers={['Metric', 'Measures', 'Target']}
            rows={[
              ['Retrieval Precision', 'Relevant docs in top-k', '> 80%'],
              ['Retrieval Recall', 'All relevant docs found', '> 70%'],
              ['Answer Relevance', 'Response addresses query', '> 90%'],
              ['Faithfulness', 'Response grounded in context', '> 95%'],
              ['Context Relevance', 'Retrieved context is useful', '> 80%'],
            ]}
          />
        </SubSection>

        <SubSection title="Hallucination Prevention">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Cite sources:</strong> Require
              model to reference specific chunks
            </li>
            <li>
              <strong className="text-slate-200">Constrain output:</strong>{' '}
              "Only answer based on provided context"
            </li>
            <li>
              <strong className="text-slate-200">Confidence scoring:</strong>{' '}
              Ask model to rate its confidence
            </li>
            <li>
              <strong className="text-slate-200">Fact verification:</strong>{' '}
              Cross-check claims against retrieved docs
            </li>
            <li>
              <strong className="text-slate-200">"I don't know":</strong> Train
              model to admit uncertainty
            </li>
          </ul>

          <InfoBox type="critical" title="Hallucination Reality Check">
            RAG reduces but doesn't eliminate hallucinations. Always implement
            guardrails for high-stakes applications. Consider human-in-the-loop
            for critical decisions.
          </InfoBox>
        </SubSection>

        <SubSection title="Evaluation Tools">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">RAGAS:</strong> Open-source RAG
              evaluation framework
            </li>
            <li>
              <strong className="text-slate-200">TruLens:</strong> LLM app
              evaluation and tracking
            </li>
            <li>
              <strong className="text-slate-200">LangSmith:</strong> LangChain's
              evaluation platform
            </li>
            <li>
              <strong className="text-slate-200">Phoenix (Arize):</strong> ML
              observability with RAG support
            </li>
            <li>
              <strong className="text-slate-200">Custom evals:</strong> Build
              domain-specific test sets
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Enterprise RAG Patterns">
        <SubSection title="Multi-tenant RAG">
          <DiagramBlock
            title="Tenant Isolation Architecture"
            description="Separate data while sharing infrastructure."
          >
            <pre className="text-xs">
              {`┌─────────────────────────────────────────────────────┐
│                   Shared Infrastructure              │
│  ┌─────────────────────────────────────────────────┐│
│  │              Vector Database                     ││
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐           ││
│  │  │Tenant A │ │Tenant B │ │Tenant C │           ││
│  │  │Namespace│ │Namespace│ │Namespace│           ││
│  │  └─────────┘ └─────────┘ └─────────┘           ││
│  └─────────────────────────────────────────────────┘│
│                                                      │
│  Query: filter by tenant_id in metadata             │
│  Index: separate namespace per tenant               │
│  Access: validate tenant_id before query            │
└─────────────────────────────────────────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Access Control">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Document-level ACLs:</strong>{' '}
              Store permissions in metadata
            </li>
            <li>
              <strong className="text-slate-200">Pre-filter:</strong> Filter by
              user permissions before search
            </li>
            <li>
              <strong className="text-slate-200">Post-filter:</strong> Remove
              unauthorized results after search
            </li>
            <li>
              <strong className="text-slate-200">Separate indexes:</strong> One
              index per access level
            </li>
          </ul>
        </SubSection>

        <SubSection title="Production Checklist">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Chunking strategy validated on real documents</li>
            <li>☐ Embedding model benchmarked on domain data</li>
            <li>☐ Vector DB scaled for expected document count</li>
            <li>☐ Hybrid search implemented if needed</li>
            <li>☐ Re-ranking evaluated for quality improvement</li>
            <li>☐ Evaluation pipeline with golden test set</li>
            <li>☐ Monitoring for retrieval quality metrics</li>
            <li>☐ Fallback behavior for no-results queries</li>
            <li>☐ Rate limiting and cost controls</li>
            <li>☐ Document update/deletion pipeline</li>
          </ul>
        </SubSection>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Memory Systems →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about AI memory beyond RAG: conversation history, episodic
          memory, and user-specific context management.
        </p>
        <a
          href="/kb/memory"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Memory Systems →
        </a>
      </div>
    </Layout>
  )
}
