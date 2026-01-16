import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'

export const Route = createFileRoute('/_public/kb/use-cases')({
  component: UseCasesPage,
})

function UseCasesPage() {
  return (
    <Layout
      title="Use Case Library"
      description="Complete infrastructure blueprints for common AI applications with cost estimates."
      breadcrumb="Use Cases"
    >
      <ContentSection title="Customer Support Bot">
        <SubSection title="Problem">
          <p>
            Handle customer inquiries 24/7, reduce support ticket volume, and
            provide instant answers from knowledge base. Target: 80% deflection
            rate.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              ['LLM', 'GPT-4o-mini or Claude Haiku', 'Cost-effective, fast'],
              ['RAG', 'Required', 'Access knowledge base'],
              ['Memory', 'Session (Redis)', 'Multi-turn conversations'],
              ['Vector DB', 'Pinecone or Qdrant', '10K-100K articles'],
              ['Latency Target', '< 2s E2E', 'User experience'],
            ]}
          />
        </SubSection>

        <DiagramBlock
          title="Support Bot Architecture"
          description="Typical customer support AI system."
        >
          <pre className="text-xs">
            {`User Query
    │
    ▼
┌─────────────────┐
│ Intent Classifier│ ──► Route to human if needed
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ RAG Pipeline    │
│ • Search KB     │
│ • Retrieve docs │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ LLM Generation  │
│ • Answer query  │
│ • Cite sources  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Response Filter │
│ • PII check     │
│ • Tone check    │
└────────┬────────┘
         │
         ▼
    Response + Feedback buttons`}
          </pre>
        </DiagramBlock>

        <SubSection title="Cost Estimate">
          <ComparisonTable
            headers={['Volume', 'Monthly Cost', 'Cost per Query']}
            rows={[
              ['10K queries/mo', '$50-100', '$0.005-0.01'],
              ['100K queries/mo', '$300-600', '$0.003-0.006'],
              ['1M queries/mo', '$2,000-4,000', '$0.002-0.004'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Internal Knowledge Assistant">
        <SubSection title="Problem">
          <p>
            Help employees find information across internal docs, wikis, Slack,
            and email. Reduce time spent searching and asking colleagues.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              [
                'LLM',
                'GPT-4o or Claude Sonnet',
                'Quality matters for internal',
              ],
              ['RAG', 'Advanced (hybrid search)', 'Diverse doc types'],
              ['Memory', 'Episodic + Semantic', 'Remember past questions'],
              ['Vector DB', 'Qdrant or Weaviate', 'Filtering by source'],
              ['Connectors', 'Confluence, Notion, Slack', 'Data ingestion'],
            ]}
          />
        </SubSection>

        <DiagramBlock
          title="Knowledge Assistant Architecture"
          description="Enterprise knowledge search and synthesis."
        >
          <pre className="text-xs">
            {`Data Sources                    Query Pipeline
┌──────────────┐               ┌──────────────┐
│  Confluence  │──┐            │  User Query  │
├──────────────┤  │            └──────┬───────┘
│   Notion     │──┤                   │
├──────────────┤  │    ┌──────────────┴──────────────┐
│   Slack      │──┼───►│     Ingestion Pipeline      │
├──────────────┤  │    │  • Extract text             │
│   Google     │──┤    │  • Chunk documents          │
│   Drive      │  │    │  • Generate embeddings      │
├──────────────┤  │    │  • Store with metadata      │
│   Email      │──┘    └──────────────┬──────────────┘
└──────────────┘                      │
                                      ▼
                              ┌──────────────┐
                              │  Vector DB   │
                              │  + Metadata  │
                              └──────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
              ┌──────────┐    ┌──────────┐    ┌──────────┐
              │ Semantic │    │ Keyword  │    │ Filter   │
              │ Search   │    │ Search   │    │ by ACL   │
              └──────────┘    └──────────┘    └──────────┘`}
          </pre>
        </DiagramBlock>

        <SubSection title="Key Considerations">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Access control:</strong>{' '}
              Respect source permissions
            </li>
            <li>
              <strong className="text-slate-200">Freshness:</strong> Sync data
              regularly (hourly/daily)
            </li>
            <li>
              <strong className="text-slate-200">Attribution:</strong> Always
              cite sources with links
            </li>
            <li>
              <strong className="text-slate-200">Feedback loop:</strong> Track
              helpful/not helpful
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Sales Copilot">
        <SubSection title="Problem">
          <p>
            Help sales reps prepare for calls, draft emails, and find relevant
            case studies. Reduce prep time and improve win rates.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              ['LLM', 'GPT-4o', 'Quality for customer-facing'],
              ['RAG', 'Multi-source', 'CRM, docs, case studies'],
              ['Memory', 'User + Account', 'Remember context'],
              ['Integrations', 'Salesforce, HubSpot', 'CRM data'],
              ['Real-time', 'Optional', 'Call assistance'],
            ]}
          />
        </SubSection>

        <SubSection title="Features">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Meeting prep:</strong>{' '}
              Summarize account history, recent interactions
            </li>
            <li>
              <strong className="text-slate-200">Email drafting:</strong>{' '}
              Generate personalized outreach
            </li>
            <li>
              <strong className="text-slate-200">Objection handling:</strong>{' '}
              Suggest responses to common objections
            </li>
            <li>
              <strong className="text-slate-200">Case study matching:</strong>{' '}
              Find relevant success stories
            </li>
            <li>
              <strong className="text-slate-200">Competitive intel:</strong>{' '}
              Surface relevant competitive info
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Healthcare Document AI">
        <SubSection title="Problem">
          <p>
            Process medical records, extract information, and assist with
            clinical documentation. Must be HIPAA compliant.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              ['LLM', 'Azure OpenAI or On-prem', 'HIPAA BAA required'],
              ['RAG', 'Required', 'Medical knowledge'],
              ['Memory', 'Patient context', 'Session-based'],
              ['Storage', 'Encrypted, audited', 'PHI protection'],
              ['Deployment', 'Private cloud/On-prem', 'Data sovereignty'],
            ]}
          />
        </SubSection>

        <SubSection title="Compliance Requirements">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">HIPAA BAA:</strong> Signed with
              all vendors
            </li>
            <li>
              <strong className="text-slate-200">PHI handling:</strong>{' '}
              Encryption at rest and transit
            </li>
            <li>
              <strong className="text-slate-200">Audit logs:</strong> All access
              logged and retained
            </li>
            <li>
              <strong className="text-slate-200">Access control:</strong>{' '}
              Role-based, minimum necessary
            </li>
            <li>
              <strong className="text-slate-200">Data retention:</strong> Per
              regulatory requirements
            </li>
          </ul>
        </SubSection>

        <InfoBox type="critical" title="Healthcare AI Warning">
          AI should assist, not replace clinical judgment. Always include human
          review for clinical decisions. Clearly disclose AI involvement to
          patients.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Legal Research AI">
        <SubSection title="Problem">
          <p>
            Help lawyers research case law, draft documents, and review
            contracts. Reduce research time while maintaining accuracy.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              ['LLM', 'Claude Sonnet (200K context)', 'Long documents'],
              ['RAG', 'Advanced with citations', 'Case law database'],
              ['Memory', 'Matter-based', 'Case context'],
              ['Vector DB', 'Large scale (millions)', 'Legal corpus'],
              ['Accuracy', 'Citation verification', 'Hallucination prevention'],
            ]}
          />
        </SubSection>

        <SubSection title="Key Features">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Case research:</strong> Find
              relevant precedents
            </li>
            <li>
              <strong className="text-slate-200">Document drafting:</strong>{' '}
              Generate first drafts
            </li>
            <li>
              <strong className="text-slate-200">Contract review:</strong>{' '}
              Identify risks and issues
            </li>
            <li>
              <strong className="text-slate-200">Citation checking:</strong>{' '}
              Verify all citations exist
            </li>
            <li>
              <strong className="text-slate-200">Summarization:</strong>{' '}
              Summarize long documents
            </li>
          </ul>
        </SubSection>

        <InfoBox type="warning" title="Legal AI Accuracy">
          Legal AI has high hallucination risk for citations. Always verify
          citations independently. Consider using retrieval-only for citations
          rather than generation.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Financial Analysis AI">
        <SubSection title="Problem">
          <p>
            Analyze financial documents, generate reports, and assist with
            investment research. Requires accuracy and auditability.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              ['LLM', 'GPT-4o or Claude', 'Numerical reasoning'],
              ['RAG', 'Structured + unstructured', 'Financial data'],
              ['Memory', 'Analysis context', 'Multi-step analysis'],
              ['Data', 'Real-time feeds', 'Market data'],
              ['Compliance', 'Audit trail', 'Regulatory'],
            ]}
          />
        </SubSection>

        <SubSection title="Use Cases">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Earnings analysis:</strong>{' '}
              Summarize and analyze earnings calls
            </li>
            <li>
              <strong className="text-slate-200">Report generation:</strong>{' '}
              Draft investment memos
            </li>
            <li>
              <strong className="text-slate-200">Risk assessment:</strong>{' '}
              Identify risks in filings
            </li>
            <li>
              <strong className="text-slate-200">Comparison:</strong> Compare
              companies/periods
            </li>
            <li>
              <strong className="text-slate-200">Q&A:</strong> Answer questions
              about financials
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Code Assistant">
        <SubSection title="Problem">
          <p>
            Help developers write, review, and debug code. Integrate with
            existing development workflows and tools.
          </p>
        </SubSection>

        <SubSection title="Infrastructure Requirements">
          <ComparisonTable
            headers={['Component', 'Specification', 'Why']}
            rows={[
              ['LLM', 'GPT-4o, Claude, or DeepSeek', 'Code quality'],
              ['RAG', 'Codebase indexing', 'Context awareness'],
              ['Memory', 'Project context', 'Consistency'],
              ['Integration', 'IDE, Git', 'Workflow'],
              ['Latency', '< 500ms for completion', 'UX'],
            ]}
          />
        </SubSection>

        <DiagramBlock
          title="Code Assistant Architecture"
          description="IDE-integrated code assistance."
        >
          <pre className="text-xs">
            {`IDE Extension                    Backend
┌──────────────┐               ┌──────────────┐
│  Code        │               │  API Server  │
│  Context     │──────────────►│              │
│  • Current   │               │  ┌────────┐  │
│    file      │               │  │ RAG    │  │
│  • Open      │               │  │ Index  │  │
│    files     │               │  └────────┘  │
│  • Git       │               │       │      │
│    history   │               │       ▼      │
└──────────────┘               │  ┌────────┐  │
                               │  │  LLM   │  │
                               │  └────────┘  │
                               └──────────────┘

Features:
• Code completion (inline)
• Code explanation
• Bug detection
• Refactoring suggestions
• Documentation generation
• Test generation`}
          </pre>
        </DiagramBlock>
      </ContentSection>

      <ContentSection title="Use Case Selection Matrix">
        <ComparisonTable
          headers={[
            'Use Case',
            'Complexity',
            'RAG Needed',
            'Memory Needed',
            'Compliance',
          ]}
          rows={[
            ['Support Bot', 'Low', 'Yes', 'Session', 'Low'],
            [
              'Knowledge Assistant',
              'Medium',
              'Yes (Advanced)',
              'Episodic',
              'Medium',
            ],
            ['Sales Copilot', 'Medium', 'Yes', 'User + Account', 'Low'],
            ['Healthcare AI', 'High', 'Yes', 'Patient', 'High (HIPAA)'],
            ['Legal Research', 'High', 'Yes (Large)', 'Matter', 'Medium'],
            ['Financial Analysis', 'High', 'Yes', 'Analysis', 'High'],
            ['Code Assistant', 'Medium', 'Yes (Code)', 'Project', 'Low'],
          ]}
        />
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Decision Guides →
        </h3>
        <p className="text-slate-400 mb-4">
          Use flowcharts and decision frameworks to make key infrastructure
          choices: build vs buy, local vs cloud, model selection, and more.
        </p>
        <a
          href="/kb/decisions"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Decision Guides →
        </a>
      </div>
    </Layout>
  )
}
