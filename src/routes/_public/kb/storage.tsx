import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'

export const Route = createFileRoute('/_public/kb/storage')({
  component: StoragePage,
})

function StoragePage() {
  return (
    <Layout
      title="Storage"
      description="Object storage, model artifacts, data versioning, and hot/cold storage strategies."
      breadcrumb="Storage"
    >
      <ContentSection title="Storage Types for AI">
        <p>
          AI systems have diverse storage needs: raw data, processed datasets,
          model weights, embeddings, and application state. Each requires
          different storage characteristics.
        </p>

        <SubSection title="Storage Type Comparison">
          <ComparisonTable
            headers={['Type', 'Use Case', 'Latency', 'Cost', 'Scalability']}
            rows={[
              [
                'Object (S3)',
                'Models, datasets, backups',
                'High (100ms+)',
                'Very low',
                'Unlimited',
              ],
              [
                'Block (EBS)',
                'Database volumes, fast access',
                'Low (1-10ms)',
                'Medium',
                'TB scale',
              ],
              [
                'File (EFS/NFS)',
                'Shared model access',
                'Medium (10-50ms)',
                'Medium',
                'PB scale',
              ],
              [
                'Local NVMe',
                'Hot data, caching',
                'Very low (<1ms)',
                'High',
                'TB scale',
              ],
              [
                'In-memory',
                'Caching, session state',
                'Microseconds',
                'Very high',
                'GB scale',
              ],
            ]}
          />
        </SubSection>

        <DiagramBlock
          title="AI Storage Architecture"
          description="Typical storage layers in an AI system."
        >
          <pre className="text-xs">
            {`┌─────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                           │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│   Hot Cache   │    │  Warm Storage │    │  Cold Storage │
│   (Redis)     │    │  (Local NVMe) │    │  (S3/GCS)     │
│               │    │               │    │               │
│ • Sessions    │    │ • Active      │    │ • Model       │
│ • Recent      │    │   models      │    │   archives    │
│   embeddings  │    │ • Frequent    │    │ • Training    │
│ • KV cache    │    │   datasets    │    │   data        │
│               │    │ • Vector DB   │    │ • Backups     │
│ Latency: μs   │    │ Latency: ms   │    │ Latency: 100ms│
│ Cost: $$$     │    │ Cost: $$      │    │ Cost: $       │
└───────────────┘    └───────────────┘    └───────────────┘`}
          </pre>
        </DiagramBlock>
      </ContentSection>

      <ContentSection title="Object Storage">
        <p>
          Object storage (S3, GCS, MinIO) is the foundation of AI data
          infrastructure. It's where you store everything that doesn't need
          sub-millisecond access.
        </p>

        <SubSection title="Object Storage Options">
          <ComparisonTable
            headers={['Service', 'Provider', 'Egress Cost', 'Best For']}
            rows={[
              ['S3', 'AWS', '$0.09/GB', 'AWS ecosystem'],
              ['GCS', 'Google', '$0.12/GB', 'GCP ecosystem, BigQuery'],
              ['Azure Blob', 'Microsoft', '$0.087/GB', 'Azure ecosystem'],
              ['MinIO', 'Self-hosted', 'Free', 'On-prem, S3 compatible'],
              [
                'Cloudflare R2',
                'Cloudflare',
                'Free egress',
                'Cost optimization',
              ],
              ['Backblaze B2', 'Backblaze', '$0.01/GB', 'Budget storage'],
            ]}
          />
        </SubSection>

        <SubSection title="Storage Classes">
          <ComparisonTable
            headers={['Class', 'Access Pattern', 'Retrieval Time', 'Cost (S3)']}
            rows={[
              ['Standard', 'Frequent', 'Immediate', '$0.023/GB'],
              ['Infrequent Access', 'Monthly', 'Immediate', '$0.0125/GB'],
              ['Glacier Instant', 'Quarterly', 'Milliseconds', '$0.004/GB'],
              ['Glacier Flexible', 'Yearly', 'Minutes-hours', '$0.0036/GB'],
              ['Glacier Deep', 'Rarely', '12-48 hours', '$0.00099/GB'],
            ]}
          />
        </SubSection>

        <InfoBox type="tip" title="Lifecycle Policies">
          Automate storage class transitions. Move training checkpoints to
          Glacier after 30 days, delete old experiment data after 90 days. This
          can reduce storage costs by 70%+.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Model Artifact Storage">
        <SubSection title="What to Store">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Model weights:</strong> The
              actual model files (GB to TB)
            </li>
            <li>
              <strong className="text-slate-200">Tokenizer:</strong> Vocabulary
              and tokenization config
            </li>
            <li>
              <strong className="text-slate-200">Config:</strong> Model
              architecture parameters
            </li>
            <li>
              <strong className="text-slate-200">Checkpoints:</strong> Training
              snapshots for recovery
            </li>
            <li>
              <strong className="text-slate-200">Metadata:</strong> Training
              params, metrics, lineage
            </li>
          </ul>
        </SubSection>

        <SubSection title="Model Registry Pattern">
          <DiagramBlock
            title="Model Registry Architecture"
            description="Centralized model management with versioning."
          >
            <pre className="text-xs">
              {`┌─────────────────────────────────────────────────────────────────┐
│                       MODEL REGISTRY                             │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    Metadata Store                            ││
│  │  • Model name, version, tags                                ││
│  │  • Training metrics, parameters                             ││
│  │  • Deployment status, endpoints                             ││
│  │  • Lineage (data, code, config)                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                              │                                   │
│                              ▼                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    Artifact Store (S3)                       ││
│  │  s3://models/                                                ││
│  │  ├── llama-7b/                                               ││
│  │  │   ├── v1.0.0/                                             ││
│  │  │   │   ├── model.safetensors                               ││
│  │  │   │   ├── tokenizer.json                                  ││
│  │  │   │   └── config.json                                     ││
│  │  │   └── v1.1.0/                                             ││
│  │  └── custom-rag-model/                                       ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Model Registry Tools">
          <ComparisonTable
            headers={['Tool', 'Type', 'Best For', 'Cost']}
            rows={[
              ['MLflow', 'Open source', 'General ML, self-hosted', 'Free'],
              ['Weights & Biases', 'SaaS', 'Experiment tracking', '$$$'],
              ['DVC', 'Open source', 'Data versioning', 'Free'],
              [
                'HuggingFace Hub',
                'SaaS',
                'Public models, sharing',
                'Free/Paid',
              ],
              ['SageMaker Registry', 'AWS', 'AWS native', 'Pay per use'],
              ['Vertex AI Registry', 'GCP', 'GCP native', 'Pay per use'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Data Versioning">
        <p>
          Versioning training data and embeddings is crucial for reproducibility
          and debugging model behavior changes.
        </p>

        <SubSection title="Versioning Strategies">
          <ComparisonTable
            headers={['Strategy', 'How It Works', 'Pros', 'Cons']}
            rows={[
              [
                'Copy-on-write',
                'Full copy each version',
                'Simple, isolated',
                'Storage expensive',
              ],
              [
                'Delta storage',
                'Store only changes',
                'Space efficient',
                'Complex retrieval',
              ],
              [
                'Git-like (DVC)',
                'Hash-based dedup',
                'Familiar workflow',
                'Learning curve',
              ],
              [
                'Timestamp partitions',
                'Date-based folders',
                'Simple, queryable',
                'No true versioning',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="DVC Workflow">
          <DiagramBlock
            title="Data Version Control"
            description="Git for data and models."
          >
            <pre className="text-xs">
              {`# Initialize DVC in your repo
dvc init

# Track a large dataset
dvc add data/training_data.parquet
git add data/training_data.parquet.dvc
git commit -m "Add training data v1"

# Push data to remote storage
dvc remote add -d myremote s3://my-bucket/dvc
dvc push

# Later: get specific version
git checkout v1.0.0
dvc checkout  # Downloads matching data version

# Track model artifacts
dvc add models/fine_tuned_llama/
git add models/fine_tuned_llama.dvc
git commit -m "Add fine-tuned model v1"`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Vector Storage">
        <p>
          Embeddings require specialized storage considerations due to their
          size and access patterns.
        </p>

        <SubSection title="Vector Storage Options">
          <ComparisonTable
            headers={['Approach', 'Storage', 'Query Speed', 'Best For']}
            rows={[
              [
                'Dedicated Vector DB',
                'Optimized indexes',
                'Fast',
                'Production RAG',
              ],
              ['pgvector', 'PostgreSQL', 'Medium', 'Small scale, existing PG'],
              [
                'FAISS on disk',
                'Memory-mapped files',
                'Fast',
                'Large scale, read-heavy',
              ],
              [
                'Object storage + cache',
                'S3 + Redis',
                'Variable',
                'Cost optimization',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Embedding Storage Sizing">
          <DiagramBlock
            title="Storage Requirements"
            description="Calculate storage needs for embeddings."
          >
            <pre className="text-xs">
              {`Storage = num_vectors × dimensions × bytes_per_float

Example: 10M documents with OpenAI embeddings
- Vectors: 10,000,000
- Dimensions: 1536 (text-embedding-3-small)
- Bytes: 4 (float32)

Raw storage: 10M × 1536 × 4 = 61.4 GB

With HNSW index overhead (~1.5x):
Total: ~92 GB

With metadata (avg 500 bytes/doc):
Metadata: 10M × 500 = 5 GB

Grand total: ~100 GB`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Hot/Cold Storage Strategy">
        <SubSection title="Data Temperature Classification">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Hot:</strong> Active models,
              current embeddings, session data
            </li>
            <li>
              <strong className="text-slate-200">Warm:</strong> Recent training
              data, backup models, logs
            </li>
            <li>
              <strong className="text-slate-200">Cold:</strong> Historical data,
              old checkpoints, archives
            </li>
            <li>
              <strong className="text-slate-200">Frozen:</strong> Compliance
              archives, rarely accessed
            </li>
          </ul>
        </SubSection>

        <SubSection title="Tiered Storage Architecture">
          <DiagramBlock
            title="Automated Data Tiering"
            description="Move data based on access patterns."
          >
            <pre className="text-xs">
              {`┌─────────────────────────────────────────────────────┐
│                   Data Lifecycle                     │
│                                                      │
│  Day 0-7:    HOT     (Local NVMe / Redis)           │
│              ↓       Access: Real-time               │
│              ↓       Cost: $$$                       │
│                                                      │
│  Day 7-30:   WARM    (S3 Standard)                  │
│              ↓       Access: Seconds                 │
│              ↓       Cost: $$                        │
│                                                      │
│  Day 30-90:  COLD    (S3 Infrequent Access)         │
│              ↓       Access: Seconds                 │
│              ↓       Cost: $                         │
│                                                      │
│  Day 90+:    FROZEN  (S3 Glacier)                   │
│                      Access: Hours                   │
│                      Cost: ¢                         │
└─────────────────────────────────────────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="info" title="Intelligent Tiering">
          AWS S3 Intelligent-Tiering automatically moves objects between tiers
          based on access patterns. Costs $0.0025/1000 objects/month but can
          save significantly on storage costs.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Backup & Disaster Recovery">
        <SubSection title="What to Back Up">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Critical:</strong> Production
              model weights, vector DB data, user data
            </li>
            <li>
              <strong className="text-slate-200">Important:</strong> Training
              data, experiment configs, fine-tuned models
            </li>
            <li>
              <strong className="text-slate-200">Nice to have:</strong> Logs,
              intermediate checkpoints, cache data
            </li>
          </ul>
        </SubSection>

        <SubSection title="Backup Strategy">
          <ComparisonTable
            headers={['Data Type', 'Frequency', 'Retention', 'Method']}
            rows={[
              ['Vector DB', 'Daily', '30 days', 'Snapshot to S3'],
              ['Model weights', 'On change', 'All versions', 'Versioned S3'],
              ['User data', 'Continuous', '90 days', 'DB replication'],
              ['Training data', 'On change', 'All versions', 'DVC + S3'],
              ['Configs', 'On change', 'All versions', 'Git'],
            ]}
          />
        </SubSection>

        <InfoBox type="critical" title="Test Your Restores">
          Backups are worthless if you can't restore them. Schedule quarterly
          restore tests. Document RTO (Recovery Time Objective) and RPO
          (Recovery Point Objective) for each data type.
        </InfoBox>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Networking →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about latency optimization, load balancing, streaming responses,
          and edge inference strategies.
        </p>
        <a
          href="/kb/networking"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Networking →
        </a>
      </div>
    </Layout>
  )
}
