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
  NetworkTopology,
  ComparisonDiagram,
  MetricsDashboard,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/networking')({
  component: NetworkingPage,
  head: () => ({
    meta: [
      {
        title:
          'AI Networking & Performance - Complete Guide | AI Infrastructure',
      },
      {
        name: 'description',
        content:
          'Comprehensive guide to AI networking: RDMA, RoCE v2, InfiniBand, Broadcom Tomahawk 6, load balancing, streaming responses, edge inference, and network optimization for GPU clusters.',
      },
      {
        name: 'keywords',
        content:
          'AI networking, RDMA, RoCE v2, InfiniBand, GPU networking, low latency AI, load balancing AI, streaming LLM, edge inference, NVLink, GPUDirect, Broadcom Tomahawk, Tomahawk 6, Jericho3AI, co-packaged optics',
      },
    ],
  }),
})

function NetworkingPage() {
  return (
    <Layout
      title="Networking & Performance"
      description="Complete guide to AI networking: RDMA protocols, load balancing, streaming responses, edge inference, and network optimization for GPU clusters."
      breadcrumb="Networking"
      keywords={[
        'AI networking',
        'RDMA',
        'RoCE v2',
        'InfiniBand',
        'GPU networking',
        'low latency',
        'load balancing',
        'streaming',
        'edge inference',
      ]}
      faqs={[
        {
          question: 'What is RDMA and why is it important for AI?',
          answer:
            'RDMA (Remote Direct Memory Access) allows direct memory-to-memory data transfer between computers without CPU involvement, achieving 1-10 microsecond latency vs 100+ for TCP. Essential for distributed AI training where GPUs must synchronize gradients frequently.',
        },
        {
          question: "What's the difference between RoCE and InfiniBand?",
          answer:
            'InfiniBand is a dedicated high-performance fabric (1-2μs latency) requiring specialized hardware. RoCE v2 provides similar performance (2-5μs) over standard Ethernet, making it more deployable in existing data centers.',
        },
        {
          question: 'How much network bandwidth do I need for AI training?',
          answer:
            'For optimal distributed training, network bandwidth should match GPU memory bandwidth. H100 clusters typically need 400 Gbps per GPU, A100 clusters need 200 Gbps per GPU.',
        },
      ]}
    >
      <ContentSection title="Why AI Needs Special Networking">
        <p>
          AI workloads have fundamentally different networking requirements than
          traditional applications. Distributed training requires frequent
          gradient synchronization across GPUs, moving gigabytes of data in
          milliseconds. Traditional networking creates bottlenecks that cripple
          performance.
        </p>

        <ComparisonDiagram
          title="Traditional vs AI-Optimized Networking"
          description="Compare the key differences between traditional and AI-optimized network architectures."
          options={[
            {
              id: 'traditional',
              label: 'Traditional',
              description: 'Standard TCP/IP networking',
              color: 'amber',
            },
            {
              id: 'ai',
              label: 'AI-Optimized',
              description: 'RDMA-based networking',
              color: 'emerald',
            },
          ]}
          items={[
            {
              feature: 'Latency',
              values: {
                traditional: '100-500 microseconds',
                ai: '2-10 microseconds',
              },
            },
            {
              feature: 'Bandwidth',
              values: {
                traditional: '10-25 Gbps',
                ai: '200-3,200 Gbps',
              },
            },
            {
              feature: 'CPU Overhead',
              values: {
                traditional: 'High (kernel involvement)',
                ai: 'Near-zero (RDMA)',
              },
            },
            {
              feature: 'Packet Loss Tolerance',
              values: {
                traditional: 'Acceptable',
                ai: 'Zero (lossless required)',
              },
            },
            {
              feature: 'Topology',
              values: {
                traditional: 'Tree/spine-leaf',
                ai: 'Fat-tree/Clos optimized',
              },
            },
          ]}
        />

        <SubSection title="Network Requirements by Workload">
          <ComparisonTable
            headers={['Workload', 'Bandwidth', 'Latency', 'Priority']}
            rows={[
              [
                'Distributed Training',
                'Very High (200-400 Gbps/GPU)',
                'Critical (<10μs)',
                'Lossless required',
              ],
              [
                'Model Serving',
                'Medium (10-100 Gbps)',
                'Important (<1ms)',
                'Consistent latency',
              ],
              [
                'Data Ingestion',
                'High (100+ Gbps)',
                'Moderate',
                'Throughput focused',
              ],
              [
                'Storage Access',
                'High (50-200 Gbps)',
                'Important',
                'Sustained bandwidth',
              ],
              [
                'Control Plane',
                'Low (1-10 Gbps)',
                'Moderate',
                'Reliability focused',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Latency Breakdown">
        <p>
          Understanding where latency comes from is the first step to optimizing
          it. AI inference has unique latency characteristics compared to
          traditional web apps.
        </p>

        <FlowDiagram
          title="End-to-End Request Latency"
          description="Breakdown of latency components in a typical AI inference request."
          steps={[
            {
              id: 'network',
              label: 'Network',
              description:
                'Client to server round-trip: 20-100ms depending on geographic distance and network quality.',
              icon: 'globe',
              color: 'blue',
            },
            {
              id: 'queue',
              label: 'Queue Wait',
              description:
                'Time waiting for GPU availability: 0-500ms depending on load and batching strategy.',
              icon: 'database',
              color: 'indigo',
            },
            {
              id: 'preprocess',
              label: 'Preprocessing',
              description:
                'Tokenization and input preparation: 5-50ms depending on input length.',
              icon: 'cpu',
              color: 'violet',
            },
            {
              id: 'prefill',
              label: 'Prefill',
              description:
                'Processing input tokens (TTFT): 50-500ms depending on context length.',
              icon: 'ai',
              color: 'emerald',
            },
            {
              id: 'decode',
              label: 'Decode',
              description:
                'Token generation: 20-50ms per token, determines generation speed.',
              icon: 'fast',
              color: 'amber',
            },
          ]}
          direction="horizontal"
          animated={true}
        />

        <SubSection title="Key Latency Metrics">
          <MetricsDashboard
            title="AI System Latency Targets"
            description="Target metrics for production AI systems."
            metrics={[
              {
                id: 'ttft',
                label: 'Time to First Token',
                value: 500,
                unit: 'ms',
                target: 500,
                trend: 'down',
                trendValue: '-15%',
                icon: 'latency',
                color: 'blue',
                description:
                  'Time from request to first response byte. Critical for perceived responsiveness.',
              },
              {
                id: 'tps',
                label: 'Tokens Per Second',
                value: 65,
                unit: 'TPS',
                target: 100,
                trend: 'up',
                trendValue: '+20%',
                icon: 'speed',
                color: 'emerald',
                description:
                  'Generation speed during streaming. 30-100 TPS typical for production.',
              },
              {
                id: 'p99',
                label: 'P99 Latency',
                value: 4200,
                unit: 'ms',
                target: 6000,
                trend: 'down',
                trendValue: '-8%',
                icon: 'server',
                color: 'amber',
                description:
                  '99th percentile response time. Should be <2x median for good UX.',
              },
              {
                id: 'cold',
                label: 'Cold Start',
                value: 8,
                unit: 'sec',
                target: 10,
                trend: 'stable',
                trendValue: '0%',
                icon: 'activity',
                color: 'rose',
                description:
                  'First request after idle. Critical for serverless deployments.',
              },
            ]}
            animated={true}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="RDMA: The Foundation of AI Networking">
        <p>
          Remote Direct Memory Access (RDMA) allows one computer to directly
          access the memory of another without involving either CPU. This
          bypasses the operating system kernel, eliminating the overhead that
          makes traditional networking slow.
        </p>

        <SubSection title="How RDMA Works">
          <ul className="list-disc list-inside space-y-3 text-slate-400">
            <li>
              <strong className="text-slate-200">Zero-copy:</strong> Data moves
              directly between application memory and network, no intermediate
              buffers or copies
            </li>
            <li>
              <strong className="text-slate-200">Kernel bypass:</strong> No
              system calls, no context switches, no CPU involvement in the data
              path
            </li>
            <li>
              <strong className="text-slate-200">Hardware offload:</strong>{' '}
              Network adapter handles all protocol processing
            </li>
            <li>
              <strong className="text-slate-200">One-sided operations:</strong>{' '}
              Read/write remote memory without involving remote CPU
            </li>
          </ul>
        </SubSection>

        <SubSection title="RDMA Protocols Compared">
          <ComparisonTable
            headers={[
              'Protocol',
              'Transport',
              'Latency',
              'Deployment',
              'Best For',
            ]}
            rows={[
              [
                'InfiniBand',
                'Native IB fabric',
                '1-2 μs',
                'Dedicated fabric',
                'HPC, dedicated AI clusters',
              ],
              [
                'RoCE v2',
                'Ethernet + UDP',
                '2-5 μs',
                'Standard Ethernet',
                'Enterprise, cloud deployments',
              ],
              [
                'iWARP',
                'Ethernet + TCP',
                '5-10 μs',
                'Any network',
                'WAN, lossy networks',
              ],
            ]}
          />
          <InfoBox type="info" title="RoCE v2 Dominance">
            RoCE v2 (RDMA over Converged Ethernet) has become the standard for
            cloud AI infrastructure. It provides InfiniBand-like performance
            over standard Ethernet hardware, enabling deployment in existing
            data centers without specialized fabric.
          </InfoBox>
        </SubSection>

        <SubSection title="RDMA Performance">
          <ComparisonTable
            headers={['Metric', 'RoCE v2 (200G)', 'InfiniBand HDR', 'TCP/IP']}
            rows={[
              ['Bandwidth', '200 Gbps', '200 Gbps', '100 Gbps'],
              ['Latency (small msg)', '2.5 μs', '1.5 μs', '50+ μs'],
              ['Latency (large msg)', '5-10 μs', '3-5 μs', '100+ μs'],
              ['Message Rate', '200M msg/sec', '250M msg/sec', '1M msg/sec'],
              ['CPU Overhead', '< 5%', '< 5%', '30-50%'],
            ]}
          />
        </SubSection>

        <SubSection title="GPUDirect Technologies">
          <p>
            NVIDIA's GPUDirect technologies enable direct data paths between
            GPUs and other devices:
          </p>
          <ComparisonTable
            headers={['Technology', 'Description', 'Benefit']}
            rows={[
              [
                'GPUDirect RDMA',
                'Network adapter reads/writes GPU memory directly',
                'Eliminates CPU copies for multi-node training',
              ],
              [
                'GPUDirect Storage',
                'Direct path between GPU and NVMe storage',
                'Faster checkpoint loading, data ingestion',
              ],
              [
                'GPUDirect P2P',
                'Direct GPU-to-GPU transfers over PCIe',
                'Fast intra-node communication',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Network Topologies for AI">
        <SubSection title="Clos/Fat-Tree Topology">
          <p>
            The Clos topology (also called fat-tree) is the standard for AI
            clusters. It provides non-blocking, full-bisection bandwidth—meaning
            any GPU can communicate with any other at full speed simultaneously.
          </p>

          <NetworkTopology
            title="3-Tier Clos Topology"
            description="Standard architecture for large AI clusters. Hover over components to learn more."
            nodes={[
              {
                id: 'spine1',
                label: 'Spine 1',
                description:
                  'Core switch providing full-mesh connectivity between leaf switches.',
                icon: 'globe',
                x: 150,
                y: 30,
                color: 'violet',
              },
              {
                id: 'spine2',
                label: 'Spine 2',
                description:
                  'Redundant spine switch for fault tolerance and load distribution.',
                icon: 'globe',
                x: 300,
                y: 30,
                color: 'violet',
              },
              {
                id: 'spine3',
                label: 'Spine 3',
                description:
                  'Additional spine capacity for non-blocking bandwidth.',
                icon: 'globe',
                x: 450,
                y: 30,
                color: 'violet',
              },
              {
                id: 'leaf1',
                label: 'Leaf 1',
                description:
                  'Top-of-rack switch connecting GPU nodes to the fabric.',
                icon: 'server',
                x: 100,
                y: 120,
                color: 'blue',
              },
              {
                id: 'leaf2',
                label: 'Leaf 2',
                description:
                  'Each leaf connects to all spine switches for redundancy.',
                icon: 'server',
                x: 250,
                y: 120,
                color: 'blue',
              },
              {
                id: 'leaf3',
                label: 'Leaf 3',
                description: 'Leaf switches aggregate traffic from GPU nodes.',
                icon: 'server',
                x: 400,
                y: 120,
                color: 'blue',
              },
              {
                id: 'gpu1',
                label: 'GPU Node 1-4',
                description:
                  '8x GPU server with NVLink interconnect within node.',
                icon: 'cpu',
                x: 100,
                y: 210,
                color: 'emerald',
              },
              {
                id: 'gpu2',
                label: 'GPU Node 5-8',
                description:
                  'Each node has 200-400 Gbps uplink to leaf switch.',
                icon: 'cpu',
                x: 250,
                y: 210,
                color: 'emerald',
              },
              {
                id: 'gpu3',
                label: 'GPU Node 9-12',
                description:
                  'Rail-optimized placement for efficient all-reduce.',
                icon: 'cpu',
                x: 400,
                y: 210,
                color: 'emerald',
              },
            ]}
            connections={[
              { from: 'spine1', to: 'leaf1' },
              { from: 'spine1', to: 'leaf2' },
              { from: 'spine1', to: 'leaf3' },
              { from: 'spine2', to: 'leaf1' },
              { from: 'spine2', to: 'leaf2' },
              { from: 'spine2', to: 'leaf3' },
              { from: 'spine3', to: 'leaf1' },
              { from: 'spine3', to: 'leaf2' },
              { from: 'spine3', to: 'leaf3' },
              { from: 'leaf1', to: 'gpu1', animated: true },
              { from: 'leaf2', to: 'gpu2', animated: true },
              { from: 'leaf3', to: 'gpu3', animated: true },
            ]}
            height={280}
          />
        </SubSection>

        <SubSection title="Rail-Optimized Topology">
          <p>
            For GPU clusters with NVLink, rail-optimized topologies align
            network connections with GPU communication patterns:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Rail:</strong> GPUs at the same
              position across nodes (GPU 0 on all nodes = Rail 0)
            </li>
            <li>
              <strong className="text-slate-200">Optimization:</strong>{' '}
              Same-rail GPUs connect to same leaf switch
            </li>
            <li>
              <strong className="text-slate-200">Benefit:</strong> Reduces spine
              switch load during all-reduce operations
            </li>
          </ul>
        </SubSection>

        <SubSection title="Network Specifications by Scale">
          <ComparisonTable
            headers={[
              'Cluster Size',
              'Topology',
              'Spine Bandwidth',
              'Per-GPU Bandwidth',
            ]}
            rows={[
              ['8-32 GPUs', 'Single leaf', 'N/A', '200-400 Gbps'],
              ['32-256 GPUs', '2-tier Clos', '800 Gbps', '200 Gbps'],
              ['256-2048 GPUs', '3-tier Clos', '3.2 Tbps', '200-400 Gbps'],
              ['2048+ GPUs', 'Multi-plane Clos', '12.8+ Tbps', '400 Gbps'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Broadcom Switching Silicon">
        <p>
          Broadcom's Tomahawk and Jericho switch families power the majority of
          hyperscale AI clusters. Understanding their capabilities helps you
          design optimal network architectures.
        </p>

        <SubSection title="Tomahawk Switch Family">
          <p>
            The Tomahawk series provides industry-leading bandwidth for leaf
            switching in AI clusters. Tomahawk 6 (Davisson) is the world's first
            102.4 Tbps switch.
          </p>

          <ComparisonTable
            headers={[
              'Switch',
              'Bandwidth',
              'SerDes',
              'Port Density (400G)',
              'Key Feature',
            ]}
            rows={[
              [
                'Tomahawk 4',
                '25.6 Tbps',
                '50G',
                '64 ports',
                'Proven production',
              ],
              [
                'Tomahawk 5',
                '51.2 Tbps',
                '100G',
                '128 ports',
                '2nd Gen CPO option',
              ],
              [
                'Tomahawk 6',
                '102.4 Tbps',
                '200G',
                '256 ports',
                '3rd Gen CPO native',
              ],
            ]}
          />

          <InfoBox type="tip" title="Tomahawk 6 for AI">
            Tomahawk 6's 102.4 Tbps capacity can connect 256 GPUs at 400G each
            in a single switch, or serve as a high-radix spine in larger
            clusters. Its 3rd generation co-packaged optics reduce power by 30%
            compared to pluggable transceivers.
          </InfoBox>
        </SubSection>

        <SubSection title="Jericho for Spine Layer">
          <p>
            While Tomahawk handles leaf switching, Broadcom's Jericho3AI
            provides spine-layer routing optimized for AI workloads:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Deep buffers:</strong> Absorb
              traffic bursts during gradient synchronization
            </li>
            <li>
              <strong className="text-slate-200">Adaptive routing:</strong>{' '}
              Dynamic path selection to avoid congested links
            </li>
            <li>
              <strong className="text-slate-200">In-network telemetry:</strong>{' '}
              Real-time visibility into congestion and errors
            </li>
            <li>
              <strong className="text-slate-200">Large routing tables:</strong>{' '}
              Scale to 100K+ GPU deployments
            </li>
          </ul>
        </SubSection>

        <SubSection title="Switch Selection Guide">
          <ComparisonTable
            headers={['Use Case', 'Recommended Switch', 'Why']}
            rows={[
              [
                'Leaf (small cluster)',
                'Tomahawk 4/5',
                'Cost-effective, proven',
              ],
              ['Leaf (large cluster)', 'Tomahawk 6', 'Maximum port density'],
              [
                'Spine (any size)',
                'Jericho3AI',
                'Deep buffers, adaptive routing',
              ],
              ['Edge/aggregation', 'Memory buffers', 'Traffic management'],
            ]}
          />

          <InfoBox type="info" title="Learn More">
            For detailed information on Broadcom's AI infrastructure solutions
            including custom ASICs and PCIe switching, see the{' '}
            <a
              href="/kb/broadcom-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              Broadcom AI Infrastructure
            </a>{' '}
            section.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Lossless Networking">
        <p>
          RDMA requires lossless networking—any packet loss causes expensive
          retransmissions that destroy performance. Traditional Ethernet drops
          packets under congestion; AI networks must prevent this.
        </p>

        <InfoBox type="critical" title="Impact of Packet Loss">
          Even 0.1% packet loss can reduce distributed training throughput by
          50% or more. RDMA performance degrades catastrophically with any
          packet loss.
        </InfoBox>

        <SubSection title="Achieving Lossless Ethernet">
          <ComparisonTable
            headers={['Technology', 'Purpose', 'How It Works']}
            rows={[
              [
                'Priority Flow Control (PFC)',
                'Prevent packet drops',
                'Pauses traffic on specific priority classes when buffers fill',
              ],
              [
                'ECN (Explicit Congestion Notification)',
                'Early warning',
                'Marks packets approaching congestion, senders slow down',
              ],
              [
                'DCQCN',
                'Congestion control',
                'Hardware-based rate limiting for RoCE v2',
              ],
              [
                'Deep Buffers',
                'Absorb bursts',
                'Large switch buffers handle traffic spikes',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="PFC Configuration">
          <DiagramBlock
            title="PFC Threshold Tuning"
            description="Proper PFC configuration prevents both drops and deadlocks."
          >
            <pre className="text-xs">
              {`Buffer Utilization
100% ┌────────────────────────────────────────┐
     │                                        │
 90% │  ████████████████████  DROP ZONE       │
     │  ████████████████████                  │
 80% │──────────────────────── PFC XOFF ──────│ ← Pause sending
     │                                        │
 70% │                                        │
     │                                        │
 60% │──────────────────────── PFC XON ───────│ ← Resume sending
     │                                        │
 50% │                                        │
     │  Normal Operation Zone                 │
  0% └────────────────────────────────────────┘

Key Settings:
• XOFF threshold: 80% (pause before overflow)
• XON threshold: 60% (resume with headroom)
• Watchdog timer: Detect PFC storms
• Per-priority configuration: Isolate RDMA traffic`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="warning" title="PFC Storm Risk">
          Misconfigured PFC can cause network-wide pauses (PFC storms).
          Implement watchdog timers and careful threshold tuning. Monitor PFC
          pause frame counts continuously.
        </InfoBox>
      </ContentSection>

      <ContentSection title="GPU Interconnects">
        <SubSection title="NVLink and NVSwitch">
          <p>
            Within a node, NVIDIA's NVLink provides direct GPU-to-GPU
            communication at speeds far exceeding PCIe.
          </p>
          <ComparisonTable
            headers={['Interconnect', 'Bandwidth', 'Latency', 'Scope']}
            rows={[
              ['NVLink 4.0 (H100)', '900 GB/s total', '~1 μs', 'Intra-node'],
              ['NVLink 3.0 (A100)', '600 GB/s total', '~1 μs', 'Intra-node'],
              ['NVSwitch', 'Full bisection', '~1 μs', 'Intra-node mesh'],
              ['PCIe 5.0', '64 GB/s', '~2 μs', 'CPU-GPU, storage'],
              ['PCIe 4.0', '32 GB/s', '~2 μs', 'Legacy systems'],
            ]}
          />
        </SubSection>

        <SubSection title="NVSwitch Architecture">
          <p>
            NVSwitch creates a fully-connected mesh between all GPUs in a node:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">DGX H100:</strong> 4 NVSwitches
              connecting 8 H100 GPUs
            </li>
            <li>
              <strong className="text-slate-200">Full bisection:</strong> Any
              GPU can communicate with any other at full speed
            </li>
            <li>
              <strong className="text-slate-200">SHARP:</strong> In-network
              reduction for collective operations
            </li>
          </ul>
        </SubSection>

        <SubSection title="Multi-Node Communication">
          <p>
            For communication between nodes, the network fabric connects via
            GPUDirect RDMA:
          </p>
          <NetworkTopology
            title="Multi-Node GPU Communication"
            description="Data flow for distributed training across nodes."
            nodes={[
              {
                id: 'gpu0',
                label: 'GPU 0',
                description: 'Source GPU initiates RDMA write.',
                icon: 'cpu',
                x: 50,
                y: 100,
                color: 'emerald',
              },
              {
                id: 'nic0',
                label: 'NIC',
                description: 'ConnectX-7 adapter with GPUDirect RDMA support.',
                icon: 'fast',
                x: 150,
                y: 100,
                color: 'blue',
              },
              {
                id: 'switch',
                label: 'Network',
                description: 'RoCE v2 fabric with lossless Ethernet.',
                icon: 'globe',
                x: 275,
                y: 100,
                color: 'violet',
              },
              {
                id: 'nic1',
                label: 'NIC',
                description: 'Remote NIC writes directly to GPU memory.',
                icon: 'fast',
                x: 400,
                y: 100,
                color: 'blue',
              },
              {
                id: 'gpu1',
                label: 'GPU 1',
                description:
                  'Destination GPU receives data without CPU involvement.',
                icon: 'cpu',
                x: 500,
                y: 100,
                color: 'emerald',
              },
            ]}
            connections={[
              { from: 'gpu0', to: 'nic0', label: 'PCIe', animated: true },
              { from: 'nic0', to: 'switch', label: 'RDMA' },
              { from: 'switch', to: 'nic1', label: 'RDMA' },
              { from: 'nic1', to: 'gpu1', label: 'PCIe', animated: true },
            ]}
            height={200}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Load Balancing">
        <SubSection title="Load Balancing Strategies">
          <ComparisonTable
            headers={['Strategy', 'How It Works', 'Best For', 'Drawback']}
            rows={[
              [
                'Round Robin',
                'Rotate through servers',
                'Homogeneous fleet',
                'Ignores load',
              ],
              [
                'Least Connections',
                'Route to least busy',
                'Variable request times',
                'Connection overhead',
              ],
              [
                'Weighted',
                'Proportional to capacity',
                'Mixed GPU types',
                'Manual tuning',
              ],
              [
                'Latency-based',
                'Route to fastest',
                'Multi-region',
                'Requires monitoring',
              ],
              [
                'Queue-aware',
                'Consider GPU queue depth',
                'LLM inference',
                'Complex to implement',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="LLM-Specific Load Balancing">
          <p>
            Standard load balancers don't understand LLM workloads. Queue-aware
            routing considers GPU queue depth:
          </p>
          <DiagramBlock
            title="Queue-Aware Load Balancer"
            description="Route based on GPU queue depth, not just connections."
          >
            <pre className="text-xs">
              {`Incoming Request
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│              Queue-Aware Router                              │
│  • Check GPU queue depth on each server                     │
│  • Estimate wait time based on queue                        │
│  • Consider request size (token count)                      │
│  • Route to server with lowest expected latency             │
└─────────────────────────────────────────────────────────────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       ▼              ▼              ▼              ▼
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│ Server 1 │  │ Server 2 │  │ Server 3 │  │ Server 4 │
│ Queue: 2 │  │ Queue: 5 │  │ Queue: 1 │  │ Queue: 3 │
│ ◄─────── │  │          │  │ ◄─────── │  │          │
│ Selected │  │          │  │ Selected │  │          │
└──────────┘  └──────────┘  └──────────┘  └──────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="tip" title="Health Checks for LLMs">
          Standard HTTP health checks aren't enough. Implement inference health
          checks that actually run a small model query. A server can be
          "healthy" but have a stuck GPU or memory leak.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Streaming Responses">
        <p>
          Streaming is essential for LLM UX. Users see tokens as they're
          generated, dramatically improving perceived latency.
        </p>

        <SubSection title="Server-Sent Events (SSE)">
          <DiagramBlock
            title="SSE Streaming Flow"
            description="Standard approach for streaming LLM responses."
          >
            <pre className="text-xs">
              {`Client                    Server                    LLM
  │                          │                        │
  │──── POST /chat ─────────►│                        │
  │                          │──── Generate ─────────►│
  │                          │                        │
  │◄─── SSE: token 1 ────────│◄─── token 1 ──────────│
  │◄─── SSE: token 2 ────────│◄─── token 2 ──────────│
  │◄─── SSE: token 3 ────────│◄─── token 3 ──────────│
  │         ...              │         ...            │
  │◄─── SSE: [DONE] ─────────│◄─── [DONE] ───────────│

SSE Format:
data: {"token": "Hello", "finish_reason": null}
data: {"token": " world", "finish_reason": null}
data: {"token": "!", "finish_reason": "stop"}
data: [DONE]`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Streaming Configuration">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Disable buffering:</strong>{' '}
              nginx: proxy_buffering off
            </li>
            <li>
              <strong className="text-slate-200">Long timeouts:</strong> Set
              5-10 minute timeouts for streaming connections
            </li>
            <li>
              <strong className="text-slate-200">No compression:</strong>{' '}
              Disable gzip for streaming (adds latency)
            </li>
            <li>
              <strong className="text-slate-200">Connection limits:</strong> SSE
              holds connections open longer, plan capacity
            </li>
            <li>
              <strong className="text-slate-200">Error handling:</strong> Client
              must handle mid-stream failures gracefully
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Caching Strategies">
        <SubSection title="Cache Types">
          <ComparisonTable
            headers={[
              'Cache Type',
              'Hit Rate',
              'Latency Savings',
              'Complexity',
            ]}
            rows={[
              ['Exact match', '5-20%', '100%', 'Low'],
              ['Semantic cache', '20-40%', '100%', 'Medium'],
              ['KV cache (prompt)', 'N/A', '30-50%', 'Medium'],
              ['Embedding cache', '80%+', '90%', 'Low'],
            ]}
          />
        </SubSection>

        <SubSection title="Semantic Caching">
          <p>
            Cache similar queries, not just exact matches. Embed queries and
            search cache by similarity:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Embed incoming query</li>
            <li>Search cache with similarity threshold (e.g., 0.95)</li>
            <li>Return cached response if match found</li>
            <li>Otherwise, generate and cache new response</li>
          </ul>
          <InfoBox type="warning" title="Cache Invalidation">
            Semantic caches can return stale data. Implement TTLs based on data
            freshness requirements. For real-time data (weather, stock prices),
            use short TTLs or skip caching.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Edge Inference">
        <p>
          Running models closer to users reduces latency and can improve
          privacy. Trade-off is limited compute and model size constraints.
        </p>

        <SubSection title="Edge Deployment Options">
          <ComparisonTable
            headers={['Platform', 'Compute', 'Max Model Size', 'Use Case']}
            rows={[
              [
                'Cloudflare Workers AI',
                'Serverless GPU',
                '7B',
                'Global edge inference',
              ],
              ['AWS Lambda + Inferentia', 'Serverless', '7B', 'AWS edge'],
              ['Vercel Edge', 'CPU only', '< 1B', 'Simple models'],
              ['On-device (mobile)', 'NPU/GPU', '< 3B', 'Offline, privacy'],
              [
                'On-device (browser)',
                'WebGPU',
                '< 1B',
                'Client-side inference',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Edge vs Cloud Decision">
          <DiagramBlock
            title="When to Use Edge"
            description="Decision framework for edge deployment."
          >
            <pre className="text-xs">
              {`Use EDGE when:
├─► Latency critical (< 100ms required)
├─► Privacy sensitive (data can't leave region)
├─► High volume, simple tasks
├─► Offline capability needed
└─► Cost optimization for simple inference

Use CLOUD when:
├─► Large models required (> 7B)
├─► Complex reasoning tasks
├─► Variable/unpredictable load
├─► Need latest model capabilities
└─► Fine-tuning or training

HYBRID approach:
├─► Edge: Embeddings, classification, simple Q&A
└─► Cloud: Complex generation, RAG, agents`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Network Optimization Checklist">
        <SubSection title="Latency Optimization">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Geographic proximity:</strong>{' '}
              Deploy in regions close to users
            </li>
            <li>
              <strong className="text-slate-200">Connection reuse:</strong>{' '}
              HTTP/2, keep-alive connections
            </li>
            <li>
              <strong className="text-slate-200">CDN:</strong> Cache static
              assets, terminate TLS at edge
            </li>
            <li>
              <strong className="text-slate-200">DNS:</strong> Use fast DNS
              providers, enable prefetching
            </li>
            <li>
              <strong className="text-slate-200">Minimize hops:</strong> 2-3
              switch hops maximum for AI traffic
            </li>
          </ul>
        </SubSection>

        <SubSection title="Throughput Optimization">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Jumbo frames:</strong> Enable
              9000-byte MTU for efficiency
            </li>
            <li>
              <strong className="text-slate-200">RDMA:</strong> Use RoCE v2 for
              GPU-to-GPU communication
            </li>
            <li>
              <strong className="text-slate-200">Batching:</strong> Combine
              multiple small requests
            </li>
            <li>
              <strong className="text-slate-200">Compression:</strong> gzip for
              non-streaming responses
            </li>
          </ul>
        </SubSection>

        <SubSection title="Reliability">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Redundant paths:</strong>{' '}
              Multiple uplinks from each leaf to spine
            </li>
            <li>
              <strong className="text-slate-200">Fast failover:</strong>{' '}
              Sub-second convergence on link failure
            </li>
            <li>
              <strong className="text-slate-200">Monitoring:</strong> Real-time
              visibility into congestion and errors
            </li>
            <li>
              <strong className="text-slate-200">Testing:</strong> Regular
              validation of failover behavior
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Orchestration →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about Docker, Kubernetes, Ray, and model serving frameworks for
          production AI deployment.
        </p>
        <a
          href="/kb/orchestration"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Orchestration →
        </a>
      </div>
    </Layout>
  )
}
