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
  '/_public/blog/securing-ai-infrastructure-enterprise',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title: 'Securing AI Infrastructure: A Complete Enterprise Guide',
      },
      {
        name: 'description',
        content:
          'Comprehensive security strategies for AI systems including data protection, model security, API security, and compliance frameworks for enterprise deployments.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl(
          '/blog/securing-ai-infrastructure-enterprise',
        ),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Securing AI Infrastructure: A Complete Enterprise Guide"
      description="Comprehensive security strategies for AI systems including data protection, model security, and compliance frameworks."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>January 4, 2025</span>
          <span>•</span>
          <span>22 min read</span>
          <span>•</span>
          <span>AI Infrastructure Team</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['Security', 'Compliance', 'Enterprise'].map((tag) => (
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
          AI infrastructure introduces unique security challenges that
          traditional IT security frameworks don't fully address. From
          protecting sensitive training data to securing model weights worth
          millions in R&D investment, AI systems require a comprehensive
          security strategy.
        </p>
        <p>
          This guide covers the five essential pillars of AI infrastructure
          security: access control, data protection, model security, API
          security, and compliance. Each section provides actionable guidance
          for enterprise deployments.
        </p>
        <InfoBox type="warning" title="Security is Non-Negotiable">
          As AI infrastructure evolves, so do security risks such as exposing
          sensitive data, model theft, or API vulnerabilities. Implement strong
          access controls, encryption, and monitoring from day one.
        </InfoBox>
      </ContentSection>

      <ContentSection title="1. Access Control and Identity Management">
        <SubSection title="Role-Based Access Control (RBAC)">
          <p>
            Access management is the foundation of AI infrastructure security.
            Define who can access specific data, models, and environments.
          </p>
          <ComparisonTable
            headers={['Role', 'Data Access', 'Model Access', 'Infrastructure']}
            rows={[
              [
                'Data Scientist',
                'Read training data',
                'Full model access',
                'Dev environments',
              ],
              [
                'ML Engineer',
                'Read processed data',
                'Deploy models',
                'Staging + Prod',
              ],
              [
                'Data Engineer',
                'Full data access',
                'No model access',
                'Data pipelines',
              ],
              [
                'Platform Admin',
                'Audit logs only',
                'No direct access',
                'Full infrastructure',
              ],
              ['Security Team', 'Audit all', 'Audit all', 'Security controls'],
            ]}
          />
        </SubSection>

        <SubSection title="Identity Best Practices">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">SSO/SAML:</strong> Integrate
              with enterprise identity providers
            </li>
            <li>
              <strong className="text-slate-200">MFA:</strong> Require
              multi-factor authentication for all access
            </li>
            <li>
              <strong className="text-slate-200">Service accounts:</strong> Use
              dedicated accounts for automated processes
            </li>
            <li>
              <strong className="text-slate-200">Regular audits:</strong> Review
              and remove inactive accounts quarterly
            </li>
            <li>
              <strong className="text-slate-200">Least privilege:</strong> Grant
              minimum necessary permissions
            </li>
          </ul>
        </SubSection>

        <SubSection title="Kubernetes RBAC for AI">
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Role for ML engineers - can deploy models but not access data
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: ml-engineer
  namespace: ml-production
rules:
- apiGroups: ["apps"]
  resources: ["deployments"]
  verbs: ["get", "list", "create", "update"]
- apiGroups: [""]
  resources: ["services", "configmaps"]
  verbs: ["get", "list", "create"]
- apiGroups: [""]
  resources: ["secrets"]
  verbs: ["get"]  # Read-only for model configs
  resourceNames: ["model-config"]  # Specific secrets only`}
            </pre>
          </div>
        </SubSection>
      </ContentSection>

      <ContentSection title="2. Data Protection">
        <SubSection title="Encryption Standards">
          <p>
            Data encryption protects information as it moves through the system
            and while stored. AI models and training datasets often contain
            proprietary or personal data.
          </p>
          <ComparisonTable
            headers={['Data State', 'Encryption', 'Key Management']}
            rows={[
              ['At rest', 'AES-256', 'HSM or cloud KMS'],
              ['In transit', 'TLS 1.3', 'Certificate rotation'],
              ['In use', 'Confidential computing', 'TEE attestation'],
              ['Backups', 'AES-256 + separate keys', 'Offline key storage'],
            ]}
          />
        </SubSection>

        <SubSection title="Data Classification">
          <p>Classify data to apply appropriate security controls:</p>
          <ComparisonTable
            headers={['Classification', 'Examples', 'Controls']}
            rows={[
              ['Public', 'Model documentation', 'Basic access control'],
              ['Internal', 'Training metrics', 'Authentication required'],
              ['Confidential', 'Training data', 'Encryption + RBAC'],
              ['Restricted', 'PII, PHI, financial', 'Full audit + DLP'],
            ]}
          />
        </SubSection>

        <SubSection title="Data Loss Prevention (DLP)">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">PII detection:</strong> Scan
              training data for personal information
            </li>
            <li>
              <strong className="text-slate-200">Data masking:</strong>{' '}
              Anonymize sensitive fields before training
            </li>
            <li>
              <strong className="text-slate-200">Egress monitoring:</strong>{' '}
              Alert on unusual data exports
            </li>
            <li>
              <strong className="text-slate-200">Watermarking:</strong> Track
              data lineage through pipelines
            </li>
          </ul>
          <InfoBox type="tip" title="Differential Privacy">
            Consider differential privacy techniques for training on sensitive
            data. This adds mathematical guarantees that individual records
            cannot be extracted from the model.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="3. Model Security">
        <SubSection title="Model Weight Protection">
          <p>
            Model weights represent significant R&D investment and competitive
            advantage. Protect them accordingly:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Encrypted storage:</strong>{' '}
              Encrypt model files at rest
            </li>
            <li>
              <strong className="text-slate-200">Access logging:</strong> Track
              all model downloads and deployments
            </li>
            <li>
              <strong className="text-slate-200">Version control:</strong>{' '}
              Maintain audit trail of model changes
            </li>
            <li>
              <strong className="text-slate-200">Secure registries:</strong> Use
              private model registries with authentication
            </li>
          </ul>
        </SubSection>

        <SubSection title="Adversarial Attack Protection">
          <ComparisonTable
            headers={['Attack Type', 'Description', 'Mitigation']}
            rows={[
              [
                'Prompt injection',
                'Malicious prompts bypass controls',
                'Input validation, guardrails',
              ],
              [
                'Data poisoning',
                'Corrupted training data',
                'Data validation, anomaly detection',
              ],
              [
                'Model extraction',
                'Stealing model via API',
                'Rate limiting, output perturbation',
              ],
              [
                'Membership inference',
                'Determine if data was in training',
                'Differential privacy',
              ],
              [
                'Evasion attacks',
                'Inputs designed to fool model',
                'Adversarial training, ensemble',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Model Integrity">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Checksums:</strong> Verify
              model files haven't been tampered with
            </li>
            <li>
              <strong className="text-slate-200">Signed models:</strong>{' '}
              Cryptographically sign model artifacts
            </li>
            <li>
              <strong className="text-slate-200">Immutable deployments:</strong>{' '}
              Deploy from verified, immutable images
            </li>
            <li>
              <strong className="text-slate-200">Runtime verification:</strong>{' '}
              Validate model behavior matches expected outputs
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="4. API Security">
        <SubSection title="API Gateway Security">
          <p>
            AI applications rely heavily on APIs. Establish strong
            authentication, rate limiting, and access control:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Authentication:</strong> API
              keys, OAuth 2.0, or JWT tokens
            </li>
            <li>
              <strong className="text-slate-200">Rate limiting:</strong> Prevent
              abuse and model extraction
            </li>
            <li>
              <strong className="text-slate-200">Input validation:</strong>{' '}
              Sanitize all inputs before processing
            </li>
            <li>
              <strong className="text-slate-200">Output filtering:</strong>{' '}
              Remove sensitive information from responses
            </li>
          </ul>
        </SubSection>

        <SubSection title="Rate Limiting Strategy">
          <ComparisonTable
            headers={['Tier', 'Requests/min', 'Tokens/day', 'Use Case']}
            rows={[
              ['Free', '10', '10,000', 'Evaluation'],
              ['Developer', '60', '100,000', 'Development'],
              ['Production', '1,000', '10,000,000', 'Production apps'],
              ['Enterprise', 'Custom', 'Unlimited', 'High-volume'],
            ]}
          />
        </SubSection>

        <SubSection title="Prompt Security">
          <p>Protect against prompt-level threats:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Injection detection:</strong>{' '}
              Scan for prompt injection patterns
            </li>
            <li>
              <strong className="text-slate-200">
                System prompt protection:
              </strong>{' '}
              Prevent extraction of system prompts
            </li>
            <li>
              <strong className="text-slate-200">Output guardrails:</strong>{' '}
              Filter harmful or sensitive outputs
            </li>
            <li>
              <strong className="text-slate-200">Jailbreak detection:</strong>{' '}
              Identify attempts to bypass safety measures
            </li>
          </ul>
          <InfoBox type="critical" title="Real-Time Protection">
            Inspect real-time traffic to AI models to protect against
            prompt-level threats, data leakage, and malicious input/output
            behaviors.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="5. Compliance and Governance">
        <SubSection title="Compliance Frameworks">
          <ComparisonTable
            headers={['Framework', 'Scope', 'Key Requirements']}
            rows={[
              [
                'SOC 2',
                'Service organizations',
                'Security, availability, confidentiality',
              ],
              ['GDPR', 'EU personal data', 'Consent, right to deletion, DPO'],
              ['HIPAA', 'Healthcare data', 'PHI protection, BAA required'],
              ['ISO 27001', 'Information security', 'ISMS, risk management'],
              [
                'PCI DSS',
                'Payment data',
                'Encryption, access control, logging',
              ],
              [
                'AI Act (EU)',
                'AI systems',
                'Risk classification, transparency',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Audit Logging">
          <p>
            Maintain comprehensive audit logs for compliance and incident
            response:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>All authentication events (success and failure)</li>
            <li>Data access and modifications</li>
            <li>Model training runs and parameters</li>
            <li>Model deployments and rollbacks</li>
            <li>API calls with request/response metadata</li>
            <li>Administrative actions and configuration changes</li>
          </ul>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Example audit log entry
{
  "timestamp": "2025-01-04T10:30:00Z",
  "event_type": "model_deployment",
  "user": "ml-engineer@company.com",
  "action": "deploy",
  "resource": "llm-v2.1",
  "environment": "production",
  "source_ip": "10.0.1.50",
  "result": "success",
  "metadata": {
    "model_version": "2.1.0",
    "replicas": 4,
    "gpu_type": "A100"
  }
}`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Data Sovereignty">
          <p>
            As AI expands globally, ensure data remains within appropriate
            geographic and legal boundaries:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Regional storage:</strong>{' '}
              Store data in regions meeting jurisdictional requirements
            </li>
            <li>
              <strong className="text-slate-200">Data residency:</strong>{' '}
              Implement policies restricting cross-border data movement
            </li>
            <li>
              <strong className="text-slate-200">Provider selection:</strong>{' '}
              Work with providers offering regional isolation
            </li>
            <li>
              <strong className="text-slate-200">Documentation:</strong>{' '}
              Maintain records of data location and transfers
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Security Architecture">
        <SubSection title="Defense in Depth">
          <div className="bg-slate-900/50 rounded-lg p-6 font-mono text-sm mt-4">
            <pre className="text-slate-300 whitespace-pre-wrap">
              {`AI Infrastructure Security Layers

┌─────────────────────────────────────────────────────────┐
│                    PERIMETER                             │
│  WAF │ DDoS Protection │ API Gateway │ Rate Limiting    │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                    NETWORK                               │
│  Segmentation │ Firewalls │ VPN │ Zero Trust            │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                    APPLICATION                           │
│  Authentication │ Authorization │ Input Validation      │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                    DATA                                  │
│  Encryption │ Masking │ DLP │ Access Control            │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                    MODEL                                 │
│  Integrity │ Adversarial Defense │ Output Filtering     │
└─────────────────────────────────────────────────────────┘`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Zero Trust Architecture">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Never trust, always verify:
              </strong>{' '}
              Authenticate every request, even internal
            </li>
            <li>
              <strong className="text-slate-200">Micro-segmentation:</strong>{' '}
              Isolate AI workloads from other systems
            </li>
            <li>
              <strong className="text-slate-200">Continuous validation:</strong>{' '}
              Re-verify identity and authorization continuously
            </li>
            <li>
              <strong className="text-slate-200">Least privilege:</strong> Grant
              minimum access for minimum time
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Security Checklist">
        <SubSection title="Pre-Deployment">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ RBAC configured with least privilege</li>
            <li>☐ MFA enabled for all users</li>
            <li>☐ Data classification completed</li>
            <li>☐ Encryption enabled (at rest and in transit)</li>
            <li>☐ API authentication and rate limiting configured</li>
            <li>☐ Audit logging enabled</li>
            <li>☐ Vulnerability scanning completed</li>
            <li>☐ Penetration testing performed</li>
          </ul>
        </SubSection>

        <SubSection title="Ongoing Operations">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Regular access reviews (quarterly)</li>
            <li>☐ Security patches applied promptly</li>
            <li>☐ Incident response plan tested</li>
            <li>☐ Backup and recovery tested</li>
            <li>☐ Compliance audits scheduled</li>
            <li>☐ Security training for team members</li>
            <li>☐ Threat modeling updated</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          Securing AI infrastructure requires a comprehensive approach that
          addresses the unique challenges of AI systems. By implementing strong
          access controls, protecting data and models, securing APIs, and
          maintaining compliance, you can build AI infrastructure that is both
          powerful and secure.
        </p>
        <p>
          Remember: security is not a one-time effort but an ongoing process.
          Continuously monitor, audit, and improve your security posture as
          threats evolve and your AI systems grow.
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
              href="/blog/definitive-guide-building-ai-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              The Definitive Guide to Building AI Infrastructure →
            </a>
          </li>
          <li>
            <a
              href="/blog/monitoring-observability-ai-systems"
              className="text-blue-400 hover:text-blue-300"
            >
              Monitoring and Observability for AI Systems →
            </a>
          </li>
          <li>
            <a
              href="/kb/security"
              className="text-blue-400 hover:text-blue-300"
            >
              Security Deep Dive →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
