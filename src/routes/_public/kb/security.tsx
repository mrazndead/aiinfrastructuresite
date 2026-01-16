import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'

export const Route = createFileRoute('/_public/kb/security')({
  component: SecurityPage,
})

function SecurityPage() {
  return (
    <Layout
      title="Security & Compliance"
      description="Data isolation, PII handling, access control, and compliance for enterprise AI."
      breadcrumb="Security"
    >
      <ContentSection title="AI Security Landscape">
        <p>
          AI systems introduce unique security challenges beyond traditional
          applications: prompt injection, data leakage through models, and
          compliance with AI-specific regulations.
        </p>

        <SubSection title="AI-Specific Threats">
          <ComparisonTable
            headers={['Threat', 'Description', 'Mitigation']}
            rows={[
              [
                'Prompt injection',
                'Malicious prompts override instructions',
                'Input validation, guardrails',
              ],
              [
                'Data extraction',
                'Extracting training data from model',
                'Output filtering, differential privacy',
              ],
              [
                'Model theft',
                'Stealing model weights or behavior',
                'Access control, rate limiting',
              ],
              [
                'Jailbreaking',
                'Bypassing safety guardrails',
                'Multi-layer filtering, monitoring',
              ],
              [
                'PII leakage',
                'Model reveals personal information',
                'Data sanitization, output filtering',
              ],
            ]}
          />
        </SubSection>

        <DiagramBlock
          title="Defense in Depth"
          description="Multiple security layers for AI systems."
        >
          <pre className="text-xs">
            {`┌─────────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                               │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Layer 1: Network Security                                   ││
│  │  • WAF, DDoS protection, TLS                                ││
│  └─────────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Layer 2: Authentication & Authorization                     ││
│  │  • API keys, OAuth, RBAC                                    ││
│  └─────────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Layer 3: Input Validation                                   ││
│  │  • Prompt injection detection, content filtering            ││
│  └─────────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Layer 4: Model Guardrails                                   ││
│  │  • System prompts, output constraints                       ││
│  └─────────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Layer 5: Output Filtering                                   ││
│  │  • PII detection, content moderation                        ││
│  └─────────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Layer 6: Monitoring & Audit                                 ││
│  │  • Logging, anomaly detection, alerts                       ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘`}
          </pre>
        </DiagramBlock>
      </ContentSection>

      <ContentSection title="Data Isolation">
        <SubSection title="Multi-Tenant Isolation">
          <ComparisonTable
            headers={['Approach', 'Isolation Level', 'Cost', 'Complexity']}
            rows={[
              ['Shared everything', 'Low (metadata only)', 'Lowest', 'Low'],
              ['Namespace isolation', 'Medium', 'Low', 'Medium'],
              ['Separate databases', 'High', 'Medium', 'Medium'],
              ['Separate infrastructure', 'Highest', 'High', 'High'],
            ]}
          />
        </SubSection>

        <SubSection title="Vector DB Isolation">
          <DiagramBlock
            title="Tenant Isolation in Vector DB"
            description="Prevent cross-tenant data access."
          >
            <pre className="text-xs">
              {`Option 1: Metadata Filtering (Weakest)
┌─────────────────────────────────────────────────────┐
│  Single Collection                                   │
│  ┌─────────────────────────────────────────────────┐│
│  │ Vector 1: tenant_id=A, data=...                 ││
│  │ Vector 2: tenant_id=B, data=...                 ││
│  │ Vector 3: tenant_id=A, data=...                 ││
│  └─────────────────────────────────────────────────┘│
│  Query: filter by tenant_id (application enforced)  │
└─────────────────────────────────────────────────────┘

Option 2: Namespace Isolation (Better)
┌─────────────────────────────────────────────────────┐
│  Namespace: tenant_a    │  Namespace: tenant_b      │
│  ┌───────────────────┐  │  ┌───────────────────┐   │
│  │ Vector 1          │  │  │ Vector 1          │   │
│  │ Vector 2          │  │  │ Vector 2          │   │
│  └───────────────────┘  │  └───────────────────┘   │
│  Queries scoped to namespace automatically          │
└─────────────────────────────────────────────────────┘

Option 3: Separate Instances (Strongest)
┌──────────────────┐  ┌──────────────────┐
│  Tenant A DB     │  │  Tenant B DB     │
│  (dedicated)     │  │  (dedicated)     │
└──────────────────┘  └──────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="critical" title="Defense in Depth">
          Never rely on a single isolation mechanism. Combine namespace
          isolation with application-level tenant validation. Log and alert on
          any cross-tenant access attempts.
        </InfoBox>
      </ContentSection>

      <ContentSection title="PII Handling">
        <SubSection title="PII Detection">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Regex patterns:</strong> SSN,
              credit cards, phone numbers
            </li>
            <li>
              <strong className="text-slate-200">NER models:</strong> Names,
              addresses, organizations
            </li>
            <li>
              <strong className="text-slate-200">ML classifiers:</strong>{' '}
              Context-aware PII detection
            </li>
            <li>
              <strong className="text-slate-200">Commercial tools:</strong> AWS
              Comprehend, Google DLP, Presidio
            </li>
          </ul>
        </SubSection>

        <SubSection title="PII Handling Strategies">
          <ComparisonTable
            headers={['Strategy', 'Description', 'Use Case']}
            rows={[
              ['Redaction', 'Replace with [REDACTED]', 'Logs, debugging'],
              ['Masking', 'Replace with ***', 'Display, exports'],
              [
                'Tokenization',
                'Replace with reversible token',
                'Processing, storage',
              ],
              ['Encryption', 'Encrypt in place', 'Storage, transit'],
              [
                'Anonymization',
                'Remove identifying info',
                'Analytics, training',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="PII Pipeline">
          <DiagramBlock
            title="PII Processing Flow"
            description="Handle PII at ingestion and output."
          >
            <pre className="text-xs">
              {`INPUT FLOW:
User Input ──► PII Detection ──► Tokenize/Redact ──► LLM
                    │
                    ▼
              PII Vault (encrypted)

OUTPUT FLOW:
LLM Output ──► PII Detection ──► Filter/Mask ──► User
                    │
                    ▼
              Audit Log

Example:
Input:  "My SSN is 123-45-6789"
To LLM: "My SSN is [PII_TOKEN_1]"
Output: "I see your SSN ends in 6789"
To User: "I see your SSN ends in ****" (masked)`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Access Control">
        <SubSection title="RBAC for AI Systems">
          <ComparisonTable
            headers={['Role', 'Permissions', 'Typical User']}
            rows={[
              ['Viewer', 'Query models, view results', 'End users'],
              ['User', 'Query, save conversations', 'Regular users'],
              ['Power User', 'Custom prompts, RAG access', 'Analysts'],
              ['Admin', 'Manage users, view logs', 'IT admins'],
              ['ML Engineer', 'Deploy models, tune params', 'ML team'],
              ['Super Admin', 'Full access, compliance', 'Security team'],
            ]}
          />
        </SubSection>

        <SubSection title="API Security">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">API keys:</strong> Rotate
              regularly, scope to specific models
            </li>
            <li>
              <strong className="text-slate-200">Rate limiting:</strong>{' '}
              Per-user and per-API-key limits
            </li>
            <li>
              <strong className="text-slate-200">IP allowlisting:</strong>{' '}
              Restrict to known networks
            </li>
            <li>
              <strong className="text-slate-200">Request signing:</strong> HMAC
              for sensitive operations
            </li>
            <li>
              <strong className="text-slate-200">Token budgets:</strong> Limit
              tokens per user/day
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Audit Logging">
        <SubSection title="What to Log">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Authentication:</strong> Login
              attempts, API key usage
            </li>
            <li>
              <strong className="text-slate-200">Queries:</strong> Prompts
              (sanitized), model used, tokens
            </li>
            <li>
              <strong className="text-slate-200">Responses:</strong> Output
              (sanitized), latency, errors
            </li>
            <li>
              <strong className="text-slate-200">Admin actions:</strong> Config
              changes, user management
            </li>
            <li>
              <strong className="text-slate-200">Security events:</strong>{' '}
              Blocked requests, anomalies
            </li>
          </ul>
        </SubSection>

        <SubSection title="Audit Log Schema">
          <DiagramBlock
            title="Audit Log Entry"
            description="Standard fields for AI audit logs."
          >
            <pre className="text-xs">
              {`{
  "timestamp": "2024-01-15T10:30:00Z",
  "event_type": "inference_request",
  "user_id": "user_123",
  "tenant_id": "tenant_abc",
  "session_id": "sess_xyz",
  "request_id": "req_456",
  
  "model": "gpt-4",
  "input_tokens": 150,
  "output_tokens": 200,
  "latency_ms": 1250,
  
  "prompt_hash": "sha256:abc...",  // Don't log raw prompts
  "pii_detected": false,
  "guardrail_triggered": false,
  
  "ip_address": "192.168.1.1",
  "user_agent": "MyApp/1.0",
  
  "status": "success",
  "error_code": null
}`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="warning" title="Log Retention">
          Balance compliance requirements with storage costs. Typical retention:
          90 days hot, 1 year warm, 7 years cold for regulated industries.
          Ensure logs are immutable and tamper-evident.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Compliance Frameworks">
        <SubSection title="Compliance Matrix">
          <ComparisonTable
            headers={['Framework', 'Focus', 'Key Requirements']}
            rows={[
              [
                'SOC 2',
                'Security controls',
                'Access control, encryption, monitoring',
              ],
              [
                'HIPAA',
                'Healthcare data',
                'PHI protection, BAAs, audit trails',
              ],
              [
                'GDPR',
                'EU privacy',
                'Consent, data minimization, right to delete',
              ],
              ['CCPA', 'CA privacy', 'Disclosure, opt-out, data access'],
              [
                'FedRAMP',
                'US government',
                'Strict controls, continuous monitoring',
              ],
              ['ISO 27001', 'InfoSec', 'Risk management, security controls'],
            ]}
          />
        </SubSection>

        <SubSection title="AI-Specific Regulations">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">EU AI Act:</strong> Risk-based
              AI regulation, transparency requirements
            </li>
            <li>
              <strong className="text-slate-200">NIST AI RMF:</strong> AI risk
              management framework
            </li>
            <li>
              <strong className="text-slate-200">NYC Local Law 144:</strong>{' '}
              Bias audits for hiring AI
            </li>
            <li>
              <strong className="text-slate-200">State AI laws:</strong>{' '}
              Emerging regulations (CO, CA, etc.)
            </li>
          </ul>
        </SubSection>

        <SubSection title="Compliance Checklist">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Data processing agreements with AI providers</li>
            <li>☐ Data residency requirements documented</li>
            <li>☐ PII handling procedures implemented</li>
            <li>☐ Audit logging enabled and retained</li>
            <li>☐ Access controls and RBAC configured</li>
            <li>☐ Encryption at rest and in transit</li>
            <li>☐ Incident response plan for AI systems</li>
            <li>☐ Model documentation and lineage</li>
            <li>☐ Bias testing and fairness audits</li>
            <li>☐ User consent and disclosure mechanisms</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="On-Prem vs Cloud Security">
        <ComparisonTable
          headers={['Aspect', 'On-Premises', 'Cloud']}
          rows={[
            ['Data control', 'Full control', 'Shared responsibility'],
            ['Compliance', 'Easier for strict regs', 'Depends on provider'],
            ['Physical security', 'Your responsibility', 'Provider handles'],
            ['Network isolation', 'Air-gap possible', 'VPC, private endpoints'],
            ['Audit', 'Full visibility', 'Provider logs + your logs'],
            ['Incident response', 'Your team', 'Shared with provider'],
          ]}
        />

        <InfoBox type="info" title="Hybrid Approach">
          Many enterprises use hybrid: sensitive data and models on-prem, less
          sensitive workloads in cloud. Use private endpoints and VPN
          connections to bridge environments securely.
        </InfoBox>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Observability →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about token tracking, latency monitoring, cost dashboards, and
          debugging AI systems in production.
        </p>
        <a
          href="/kb/observability"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Observability →
        </a>
      </div>
    </Layout>
  )
}
