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
  LayeredArchitecture,
  FlowDiagram,
  ComparisonDiagram,
  StackDiagram,
  TimelineDiagram,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/nvidia-enterprise')({
  component: NvidiaEnterprisePage,
})

function NvidiaEnterprisePage() {
  return (
    <Layout
      title="NVIDIA AI Enterprise Platform"
      description="Complete guide to NVIDIA AI Enterprise - the end-to-end software platform for building, deploying, and managing production AI applications at scale."
      breadcrumb="NVIDIA AI Enterprise"
      keywords={[
        'NVIDIA AI Enterprise',
        'NVIDIA NIM',
        'NVIDIA NeMo',
        'enterprise AI platform',
        'AI microservices',
        'GPU software stack',
        'AI deployment',
        'production AI',
      ]}
      faqs={[
        {
          question: 'What is NVIDIA AI Enterprise?',
          answer:
            'NVIDIA AI Enterprise is an end-to-end, cloud-native software platform that accelerates data science pipelines and streamlines development and deployment of production-grade AI applications including generative AI and co-pilots.',
        },
        {
          question: 'What are NVIDIA NIM microservices?',
          answer:
            'NVIDIA NIM microservices are easy-to-use, pre-optimized containers that accelerate the deployment of foundation models on any cloud or data center with production-grade runtimes and enterprise support.',
        },
        {
          question:
            "What's the difference between Production Branch and Feature Branch?",
          answer:
            'Production Branch (PB) provides API stability and security for mission-critical applications, while Feature Branch (FB) delivers the latest features and optimizations for teams wanting cutting-edge capabilities.',
        },
      ]}
    >
      <ContentSection title="What is NVIDIA AI Enterprise?">
        <p>
          NVIDIA AI Enterprise is a comprehensive software suite designed to
          accelerate AI development and deployment across cloud, data center,
          and edge environments. It provides optimized performance, robust
          security, and stability for both development and production AI use
          cases.
        </p>

        <SubSection title="Platform Overview">
          <p>
            The platform consists of two main software categories that work
            together to deliver enterprise-grade AI capabilities:
          </p>

          <LayeredArchitecture
            title="NVIDIA AI Enterprise Architecture"
            description="The platform spans application and infrastructure layers, each optimized for specific AI workloads."
            layers={[
              {
                id: 'application',
                label: 'Application Software',
                description:
                  'Tools for building AI agents, generative AI, and domain-specific AI workflows.',
                items: [
                  'NVIDIA NIM',
                  'NVIDIA NeMo',
                  'Triton Inference Server',
                  'SDKs & Frameworks',
                ],
                color: 'blue',
              },
              {
                id: 'runtime',
                label: 'AI Runtimes',
                description:
                  'Optimized inference and training runtimes with multiple backends.',
                items: [
                  'Inference Runtimes',
                  'Training Runtimes',
                  'Model Optimization',
                ],
                color: 'indigo',
              },
              {
                id: 'orchestration',
                label: 'Kubernetes Operators',
                description:
                  'Automated deployment and lifecycle management for AI workloads.',
                items: [
                  'GPU Operator',
                  'Network Operator',
                  'NIM Operator',
                  'NeMo Operator',
                ],
                color: 'violet',
              },
              {
                id: 'infrastructure',
                label: 'Infrastructure Software',
                description:
                  'Drivers and tools for managing GPU and networking hardware.',
                items: [
                  'GPU Drivers',
                  'Network Drivers',
                  'vGPU Software',
                  'Base Command Manager',
                ],
                color: 'emerald',
              },
              {
                id: 'hardware',
                label: 'Hardware Layer',
                description:
                  'NVIDIA-certified systems optimized for AI workloads.',
                items: [
                  'DGX Systems',
                  'HGX Platforms',
                  'Certified Servers',
                  'Networking',
                ],
                color: 'amber',
              },
            ]}
          />
        </SubSection>

        <SubSection title="Key Components">
          <ComparisonTable
            headers={['Component', 'Purpose', 'Key Features']}
            rows={[
              [
                'NVIDIA NIM',
                'Model deployment microservices',
                'Pre-optimized containers, production runtimes, stable APIs',
              ],
              [
                'NVIDIA NeMo',
                'AI agent lifecycle management',
                'Build, deploy, optimize AI agents at scale',
              ],
              [
                'Triton Inference Server',
                'Multi-framework model serving',
                'Multiple backends, dynamic batching, model ensemble',
              ],
              [
                'GPU Operator',
                'Kubernetes GPU management',
                'Automated driver deployment, GPU monitoring',
              ],
              [
                'Base Command Manager',
                'Cluster management',
                'Provisioning, monitoring, job scheduling',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="NVIDIA NIM Microservices">
        <p>
          NVIDIA NIM (NVIDIA Inference Microservices) are pre-built, optimized
          containers that dramatically simplify the deployment of foundation
          models. They're designed to bridge the gap between AI development and
          enterprise operations.
        </p>

        <InfoBox type="tip" title="Why NIM Matters">
          NIM microservices can enable 10-100x more enterprise application
          developers to contribute to AI transformations by abstracting away the
          complexity of model optimization and deployment.
        </InfoBox>

        <SubSection title="NIM Architecture">
          <FlowDiagram
            title="NIM Deployment Flow"
            description="How NIM microservices simplify model deployment from development to production."
            steps={[
              {
                id: 'select',
                label: 'Select Model',
                description:
                  'Choose from NGC catalog of pre-optimized models or bring your own.',
                icon: 'search',
                color: 'blue',
              },
              {
                id: 'configure',
                label: 'Configure NIM',
                description:
                  'Set hardware targets, scaling parameters, and API endpoints.',
                icon: 'settings',
                color: 'indigo',
              },
              {
                id: 'deploy',
                label: 'Deploy Container',
                description:
                  'Deploy optimized container to any cloud, data center, or edge.',
                icon: 'server',
                color: 'violet',
              },
              {
                id: 'serve',
                label: 'Serve Inference',
                description:
                  'Production-ready API with enterprise support and security updates.',
                icon: 'ai',
                color: 'emerald',
              },
            ]}
            direction="horizontal"
            animated={true}
          />
        </SubSection>

        <SubSection title="NIM Benefits">
          <ComparisonDiagram
            title="Traditional vs NIM Deployment"
            description="Compare the complexity and time-to-deployment between approaches."
            options={[
              {
                id: 'traditional',
                label: 'Traditional',
                description: 'Manual optimization and deployment',
                color: 'amber',
              },
              {
                id: 'nim',
                label: 'NVIDIA NIM',
                description: 'Pre-optimized microservices',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'Time to Deploy',
                values: {
                  traditional: 'Weeks to months',
                  nim: 'Minutes to hours',
                },
              },
              {
                feature: 'Optimization Required',
                values: {
                  traditional: 'Manual TensorRT, quantization',
                  nim: 'Pre-optimized',
                },
              },
              {
                feature: 'Infrastructure Setup',
                values: {
                  traditional: 'Complex configuration',
                  nim: 'Container pull & run',
                },
              },
              {
                feature: 'Security Updates',
                values: {
                  traditional: 'Self-managed',
                  nim: 'Automatic with support',
                },
              },
              {
                feature: 'API Stability',
                values: {
                  traditional: 'Version dependent',
                  nim: 'Stable, enterprise-backed',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="Supported Model Types">
          <ComparisonTable
            headers={['Category', 'Examples', 'Use Cases']}
            rows={[
              [
                'Large Language Models',
                'LLaMA, Mistral, Nemotron',
                'Chat, code generation, reasoning',
              ],
              [
                'Vision Models',
                'CLIP, SAM, Detection models',
                'Image analysis, object detection',
              ],
              [
                'Speech AI',
                'Whisper, TTS models',
                'Transcription, voice synthesis',
              ],
              ['Embedding Models', 'E5, BGE, NV-Embed', 'RAG, semantic search'],
              [
                'Multimodal',
                'LLaVA, Vision-Language models',
                'Image understanding, visual QA',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Release Branches">
        <p>
          NVIDIA AI Enterprise uses a branch-based release strategy to meet
          different organizational needs - from cutting-edge features to
          long-term stability for regulated industries.
        </p>

        <SubSection title="Branch Types">
          <ComparisonDiagram
            title="Release Branch Comparison"
            description="Choose the right branch based on your stability and feature requirements."
            options={[
              {
                id: 'fb',
                label: 'Feature Branch',
                description: 'Latest features and optimizations',
                color: 'blue',
              },
              {
                id: 'pb',
                label: 'Production Branch',
                description: 'Stable APIs for production',
                color: 'emerald',
              },
              {
                id: 'ltsb',
                label: 'Long-Term Support',
                description: '36 months of stability',
                color: 'violet',
              },
            ]}
            items={[
              {
                feature: 'Support Duration',
                values: {
                  fb: 'Until next release',
                  pb: '6-8 months',
                  ltsb: '36 months',
                },
              },
              {
                feature: 'API Stability',
                values: {
                  fb: 'May change',
                  pb: 'Stable within branch',
                  ltsb: 'Guaranteed stable',
                },
              },
              {
                feature: 'New Features',
                values: {
                  fb: 'Latest available',
                  pb: 'Curated selection',
                  ltsb: 'Security fixes only',
                },
              },
              {
                feature: 'Best For',
                values: {
                  fb: 'Development, POCs',
                  pb: 'Production workloads',
                  ltsb: 'Regulated industries',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="Release Timeline">
          <TimelineDiagram
            title="NVIDIA AI Enterprise Release Cadence"
            description="Understanding the release schedule helps plan upgrades and maintenance windows."
            events={[
              {
                id: 'fb',
                duration: 'Continuous',
                label: 'Feature Branch Updates',
                description:
                  'Regular updates with latest NIM versions, models, and optimizations.',
                status: 'current',
              },
              {
                id: 'pb-h1',
                duration: 'H1 (May)',
                label: 'Production Branch H1',
                description:
                  'First production branch of the year with 6-month support.',
                status: 'completed',
              },
              {
                id: 'pb-h2',
                duration: 'H2 (October)',
                label: 'Production Branch H2',
                description:
                  'Second production branch with latest stable features.',
                status: 'upcoming',
              },
              {
                id: 'ltsb',
                duration: 'Annual',
                label: 'Long-Term Support Branch',
                description:
                  'Annual LTSB release for regulated environments requiring 36-month stability.',
                status: 'upcoming',
              },
            ]}
          />
        </SubSection>

        <InfoBox type="warning" title="Branch Selection">
          Choose your branch carefully based on your deployment requirements.
          Moving between branches may require application changes due to API
          differences. Consult the migration guides before upgrading.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Deployment Options">
        <p>
          NVIDIA AI Enterprise supports multiple deployment targets, from bare
          metal servers to virtualized environments and cloud platforms.
        </p>

        <SubSection title="Deployment Architectures">
          <StackDiagram
            title="Deployment Stack Options"
            description="Choose the deployment architecture that matches your infrastructure."
            layers={[
              {
                id: 'workload',
                label: 'AI Workloads',
                description:
                  'Your AI applications, models, and inference services.',
                items: ['NIM Containers', 'Custom Models', 'AI Pipelines'],
                color: 'blue',
              },
              {
                id: 'orchestration',
                label: 'Container Orchestration',
                description: 'Kubernetes or standalone container runtime.',
                items: ['Kubernetes', 'OpenShift', 'Docker', 'Podman'],
                color: 'indigo',
              },
              {
                id: 'platform',
                label: 'Platform Layer',
                description: 'Operating system and virtualization layer.',
                items: [
                  'Bare Metal Linux',
                  'VMware vSphere',
                  'KVM',
                  'Cloud VMs',
                ],
                color: 'violet',
              },
              {
                id: 'drivers',
                label: 'NVIDIA Software',
                description: 'GPU drivers and CUDA runtime environment.',
                items: ['GPU Drivers', 'CUDA Toolkit', 'Container Toolkit'],
                color: 'emerald',
              },
              {
                id: 'hardware',
                label: 'Hardware',
                description: 'NVIDIA GPUs and certified server systems.',
                items: ['H100', 'A100', 'L4', 'DGX Systems'],
                color: 'amber',
              },
            ]}
            direction="down"
          />
        </SubSection>

        <SubSection title="Deployment Guides">
          <ComparisonTable
            headers={['Environment', 'Best For', 'Key Considerations']}
            rows={[
              [
                'Bare Metal',
                'Maximum performance',
                'Direct GPU access, lowest latency',
              ],
              [
                'VMware vSphere',
                'Enterprise virtualization',
                'vGPU support, VM isolation',
              ],
              [
                'OpenShift on Bare Metal',
                'Enterprise Kubernetes',
                'Red Hat support, security features',
              ],
              [
                'Cloud (AWS/GCP/Azure)',
                'Scalability, managed services',
                'GPU instance availability, costs',
              ],
              [
                'RHEL with KVM',
                'Open-source virtualization',
                'GPU passthrough, flexibility',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Infrastructure Software">
        <p>
          The infrastructure layer provides the foundation for running AI
          workloads efficiently, including GPU drivers, Kubernetes operators,
          and cluster management tools.
        </p>

        <SubSection title="GPU Operator">
          <p>
            The NVIDIA GPU Operator automates the management of all NVIDIA
            software components needed to provision GPUs in Kubernetes clusters.
          </p>

          <DiagramBlock
            title="GPU Operator Components"
            description="What the GPU Operator manages automatically."
          >
            <pre className="text-xs">
              {`GPU Operator
├── Driver Container
│   └── Installs/updates NVIDIA drivers
├── Container Toolkit
│   └── Enables GPU access in containers
├── Device Plugin
│   └── Exposes GPUs to Kubernetes scheduler
├── DCGM Exporter
│   └── GPU metrics for monitoring
├── MIG Manager
│   └── Multi-Instance GPU configuration
└── GPU Feature Discovery
    └── Labels nodes with GPU capabilities`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Network Operator">
          <p>
            For multi-node training and high-performance inference, the Network
            Operator manages NVIDIA networking components including RDMA and
            GPUDirect.
          </p>

          <ComparisonTable
            headers={['Feature', 'Benefit', 'Use Case']}
            rows={[
              ['RDMA', 'Low-latency networking', 'Distributed training'],
              [
                'GPUDirect',
                'Direct GPU-to-GPU communication',
                'Multi-node inference',
              ],
              ['RoCE', 'RDMA over Ethernet', 'Standard datacenter networks'],
              [
                'InfiniBand',
                'Highest bandwidth',
                'HPC and large-scale training',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Base Command Manager">
          <p>
            For large-scale deployments, Base Command Manager provides cluster
            provisioning, job scheduling, and infrastructure monitoring.
          </p>

          <InfoBox type="info" title="When to Use BCM">
            Base Command Manager is ideal for organizations managing multiple
            GPU clusters or running large-scale training jobs. For smaller
            deployments, standard Kubernetes with GPU Operator may be
            sufficient.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Security & Compliance">
        <p>
          NVIDIA AI Enterprise includes enterprise-grade security features and
          compliance certifications for regulated industries.
        </p>

        <SubSection title="Security Features">
          <ComparisonTable
            headers={['Feature', 'Description', 'Benefit']}
            rows={[
              [
                'Container Security',
                'Signed, scanned containers',
                'Supply chain integrity',
              ],
              [
                'CVE Monitoring',
                'Continuous vulnerability scanning',
                'Proactive security updates',
              ],
              ['Secure Boot', 'Verified boot chain', 'Tamper protection'],
              ['Encryption', 'Data at rest and in transit', 'Data protection'],
              [
                'RBAC Integration',
                'Kubernetes native access control',
                'Fine-grained permissions',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Compliance">
          <p>
            NVIDIA AI Enterprise is designed to meet the requirements of
            regulated industries including healthcare, finance, and government.
          </p>

          <InfoBox type="tip" title="Government & Regulated Industries">
            The Long-Term Support Branch (LTSB) provides 36 months of API
            stability and security updates, making it ideal for environments
            with strict change management requirements.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Getting Started">
        <SubSection title="Quick Start Steps">
          <FlowDiagram
            title="NVIDIA AI Enterprise Setup"
            description="Follow these steps to get started with NVIDIA AI Enterprise."
            steps={[
              {
                id: 'license',
                label: 'Obtain License',
                description:
                  'Get NVIDIA AI Enterprise subscription or trial access.',
                icon: 'document',
                color: 'blue',
              },
              {
                id: 'infra',
                label: 'Prepare Infrastructure',
                description:
                  'Set up NVIDIA-certified hardware with supported OS.',
                icon: 'server',
                color: 'indigo',
              },
              {
                id: 'install',
                label: 'Install Software',
                description:
                  'Deploy GPU Operator and configure Kubernetes cluster.',
                icon: 'settings',
                color: 'violet',
              },
              {
                id: 'deploy',
                label: 'Deploy NIM',
                description: 'Pull and run NIM containers from NGC catalog.',
                icon: 'ai',
                color: 'emerald',
              },
            ]}
            direction="horizontal"
            animated={true}
          />
        </SubSection>

        <SubSection title="Resources">
          <ComparisonTable
            headers={['Resource', 'Description', 'Link']}
            rows={[
              [
                'NGC Catalog',
                'Pre-built containers and models',
                <a
                  key="ngc"
                  href="https://www.catalog.ngc.nvidia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  catalog.ngc.nvidia.com
                </a>,
              ],
              [
                'Documentation',
                'Complete technical guides',
                <a
                  key="docs"
                  href="https://www.docs.nvidia.com/ai-enterprise"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  docs.nvidia.com/ai-enterprise
                </a>,
              ],
              [
                'Support Portal',
                'Enterprise support access',
                <a
                  key="support"
                  href="https://www.enterprise-support.nvidia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  enterprise-support.nvidia.com
                </a>,
              ],
              [
                'Developer Forums',
                'Community discussions',
                <a
                  key="forums"
                  href="https://www.forums.developer.nvidia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  forums.developer.nvidia.com
                </a>,
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Compute →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about GPU selection, VRAM planning, and compute optimization
          strategies for AI workloads.
        </p>
        <a
          href="/kb/compute"
          className="text-emerald-400 hover:text-emerald-300 font-medium"
        >
          Continue to Compute →
        </a>
      </div>
    </Layout>
  )
}
