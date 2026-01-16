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
  '/_public/blog/high-performance-networking-ai-clusters',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title: 'High-Performance Networking for AI Infrastructure at Scale',
      },
      {
        name: 'description',
        content:
          'How to design low-latency, high-bandwidth networks for GPU clusters using RDMA, RoCE, Broadcom Tomahawk switches, and modern interconnects. Essential networking for AI training and inference.',
      },
      {
        name: 'keywords',
        content:
          'AI networking, RDMA, RoCE v2, Broadcom Tomahawk, Tomahawk 6, GPU networking, AI cluster networking, high-performance networking, lossless Ethernet',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl(
          '/blog/high-performance-networking-ai-clusters',
        ),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="High-Performance Networking for AI Infrastructure at Scale"
      description="How to design low-latency, high-bandwidth networks for GPU clusters using RDMA, RoCE, and modern interconnects."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>January 6, 2025</span>
          <span>•</span>
          <span>15 min read</span>
          <span>•</span>
          <span>AI Infrastructure Team</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['Networking', 'RDMA', 'Performance'].map((tag) => (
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
          Networking is the often-overlooked backbone of AI infrastructure.
          While GPUs get most of the attention, the network connecting them
          determines whether your cluster performs as a unified supercomputer or
          a collection of isolated machines.
        </p>
        <p>
          Modern AI workloads—especially distributed training of large language
          models—require ultra-low latency and massive bandwidth between GPUs.
          This article explores the networking technologies that make this
          possible, from RDMA protocols to network topologies optimized for AI.
        </p>
        <InfoBox type="info" title="Key Insight">
          Oracle AI Infrastructure provides one of the highest performance,
          lowest cost GPU cluster technologies in the world with RDMA as part of
          lossless, nonblocking network architecture—achieving 2.5 to 9.1
          microseconds of latency for cluster networking.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Why AI Needs Special Networking">
        <SubSection title="The Distributed Training Challenge">
          <p>
            Training large models requires distributing work across multiple
            GPUs. During each training step, GPUs must synchronize
            gradients—exchanging gigabytes of data in milliseconds. Traditional
            networking creates bottlenecks that cripple performance.
          </p>
          <ComparisonTable
            headers={[
              'Aspect',
              'Traditional Networking',
              'AI-Optimized Networking',
            ]}
            rows={[
              ['Latency', '100-500 microseconds', '2-10 microseconds'],
              ['Bandwidth', '10-25 Gbps', '200-3,200 Gbps'],
              ['CPU Overhead', 'High (kernel involvement)', 'Near-zero (RDMA)'],
              ['Packet Loss', 'Acceptable', 'Zero tolerance (lossless)'],
              ['Topology', 'Tree/spine-leaf', 'Fat-tree/Clos optimized'],
            ]}
          />
        </SubSection>

        <SubSection title="Network Requirements by Workload">
          <ComparisonTable
            headers={['Workload', 'Bandwidth Need', 'Latency Need', 'Priority']}
            rows={[
              [
                'Distributed Training',
                'Very High',
                'Critical',
                'Lossless required',
              ],
              ['Model Serving', 'Medium', 'Important', 'Consistent latency'],
              ['Data Ingestion', 'High', 'Moderate', 'Throughput focused'],
              ['Storage Access', 'High', 'Important', 'Sustained bandwidth'],
              ['Control Plane', 'Low', 'Moderate', 'Reliability focused'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="RDMA: The Foundation of AI Networking">
        <SubSection title="What is RDMA?">
          <p>
            Remote Direct Memory Access (RDMA) allows one computer to directly
            access the memory of another without involving either CPU. This
            bypasses the operating system kernel, eliminating the overhead that
            makes traditional networking slow.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Zero-copy:</strong> Data moves
              directly between application memory and network, no intermediate
              buffers
            </li>
            <li>
              <strong className="text-slate-200">Kernel bypass:</strong> No
              system calls, no context switches, no CPU involvement in data path
            </li>
            <li>
              <strong className="text-slate-200">Hardware offload:</strong>{' '}
              Network adapter handles protocol processing
            </li>
          </ul>
        </SubSection>

        <SubSection title="RDMA Protocols">
          <ComparisonTable
            headers={['Protocol', 'Transport', 'Latency', 'Best For']}
            rows={[
              [
                'InfiniBand',
                'Native IB',
                '1-2 μs',
                'HPC, dedicated AI clusters',
              ],
              [
                'RoCE v2',
                'Ethernet + UDP',
                '2-5 μs',
                'Enterprise, cloud deployments',
              ],
              ['iWARP', 'Ethernet + TCP', '5-10 μs', 'WAN, lossy networks'],
            ]}
          />
          <InfoBox type="tip" title="RoCE v2 Dominance">
            RoCE v2 (RDMA over Converged Ethernet) has become the standard for
            cloud AI infrastructure. It provides InfiniBand-like performance
            over standard Ethernet hardware, enabling deployment in existing
            data centers.
          </InfoBox>
        </SubSection>

        <SubSection title="RDMA Performance Numbers">
          <p>Real-world RDMA performance in modern AI clusters:</p>
          <ComparisonTable
            headers={['Metric', 'RoCE v2 (200G)', 'InfiniBand HDR']}
            rows={[
              ['Bandwidth', '200 Gbps', '200 Gbps'],
              ['Latency (small msg)', '2.5 μs', '1.5 μs'],
              ['Latency (large msg)', '5-10 μs', '3-5 μs'],
              ['Message Rate', '200M msg/sec', '250M msg/sec'],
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
          <div className="bg-slate-900/50 rounded-lg p-6 font-mono text-sm mt-4">
            <pre className="text-slate-300 whitespace-pre-wrap">
              {`3-Tier Clos Topology for AI Cluster

         ┌─────────────────────────────────────┐
         │           Spine Switches            │
         │    (Full mesh, highest bandwidth)   │
         └─────────────────────────────────────┘
                    │         │         │
         ┌──────────┼─────────┼─────────┼──────────┐
         │          │         │         │          │
    ┌────▼────┐ ┌───▼────┐ ┌──▼───┐ ┌───▼────┐
    │  Leaf   │ │  Leaf  │ │ Leaf │ │  Leaf  │
    │Switch 1 │ │Switch 2│ │Sw. 3 │ │Switch 4│
    └────┬────┘ └───┬────┘ └──┬───┘ └───┬────┘
         │          │         │         │
    ┌────▼────┐ ┌───▼────┐ ┌──▼───┐ ┌───▼────┐
    │GPU Node │ │GPU Node│ │GPU   │ │GPU Node│
    │  1-8    │ │  9-16  │ │17-24 │ │ 25-32  │
    └─────────┘ └────────┘ └──────┘ └────────┘

Key Properties:
• Non-blocking: Full bandwidth between any pair
• Scalable: Add more spine switches for more capacity
• Redundant: Multiple paths for fault tolerance`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Broadcom Switching Silicon">
          <p>
            Broadcom's Tomahawk and Jericho switch families power the majority
            of hyperscale AI clusters. Understanding their capabilities helps
            you select the right hardware for your network design.
          </p>
          <ComparisonTable
            headers={['Switch', 'Bandwidth', 'SerDes', 'Port Density (400G)']}
            rows={[
              ['Tomahawk 4', '25.6 Tbps', '50G', '64 ports'],
              ['Tomahawk 5', '51.2 Tbps', '100G', '128 ports'],
              ['Tomahawk 6', '102.4 Tbps', '200G', '256 ports'],
            ]}
          />
          <InfoBox type="tip" title="Tomahawk 6 for AI">
            Tomahawk 6 (Davisson) is the world's first 102.4 Tbps switch. Its
            3rd generation co-packaged optics reduce power by 30% compared to
            pluggable transceivers, making it ideal for large-scale AI clusters.
            Learn more in our{' '}
            <a
              href="/kb/broadcom-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              Broadcom AI Infrastructure guide
            </a>
            .
          </InfoBox>
        </SubSection>

        <SubSection title="Rail-Optimized Topology">
          <p>
            For GPU clusters with NVLink, rail-optimized topologies align
            network connections with GPU communication patterns, reducing
            cross-rail traffic.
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
              'Leaf Bandwidth',
            ]}
            rows={[
              ['8-32 GPUs', 'Single leaf', 'N/A', '200-400 Gbps/GPU'],
              ['32-256 GPUs', '2-tier Clos', '800 Gbps', '200 Gbps/GPU'],
              ['256-2048 GPUs', '3-tier Clos', '3.2 Tbps', '200-400 Gbps/GPU'],
              ['2048+ GPUs', 'Multi-plane Clos', '12.8+ Tbps', '400 Gbps/GPU'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Lossless Networking for AI">
        <SubSection title="Why Lossless Matters">
          <p>
            RDMA requires lossless networking—any packet loss causes expensive
            retransmissions that destroy performance. Traditional Ethernet drops
            packets under congestion; AI networks must prevent this.
          </p>
          <InfoBox type="warning" title="Impact of Packet Loss">
            Even 0.1% packet loss can reduce distributed training throughput by
            50% or more. RDMA performance degrades catastrophically with any
            packet loss.
          </InfoBox>
        </SubSection>

        <SubSection title="Achieving Lossless Ethernet">
          <ul className="list-disc list-inside space-y-3 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Priority Flow Control (PFC):
              </strong>{' '}
              Pauses traffic on specific priority classes when buffers fill,
              preventing drops
            </li>
            <li>
              <strong className="text-slate-200">
                Explicit Congestion Notification (ECN):
              </strong>{' '}
              Marks packets approaching congestion, allowing senders to slow
              down proactively
            </li>
            <li>
              <strong className="text-slate-200">
                Data Center Bridging (DCB):
              </strong>{' '}
              Suite of standards (PFC, ECN, ETS) for lossless Ethernet
            </li>
            <li>
              <strong className="text-slate-200">Deep Buffers:</strong> Switches
              with large packet buffers absorb traffic bursts
            </li>
          </ul>
        </SubSection>

        <SubSection title="Congestion Control">
          <p>
            Modern AI networks use sophisticated congestion control to maintain
            performance under load:
          </p>
          <ComparisonTable
            headers={['Algorithm', 'Type', 'Best For']}
            rows={[
              ['DCQCN', 'Hardware-based', 'RoCE v2 networks, standard choice'],
              [
                'HPCC',
                'In-network telemetry',
                'Ultra-low latency requirements',
              ],
              ['Swift', 'Delay-based', 'Mixed workload environments'],
              ['TIMELY', 'RTT-based', 'Simpler deployments'],
            ]}
          />
        </SubSection>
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
            ]}
          />
        </SubSection>

        <SubSection title="Multi-Node GPU Communication">
          <p>
            For communication between nodes, GPUDirect RDMA enables direct
            transfers between GPU memory across the network:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">GPUDirect RDMA:</strong>{' '}
              Network adapter reads/writes GPU memory directly
            </li>
            <li>
              <strong className="text-slate-200">GPUDirect Storage:</strong>{' '}
              Direct path between GPU and NVMe storage
            </li>
            <li>
              <strong className="text-slate-200">NCCL:</strong> NVIDIA's
              collective communication library optimizes multi-GPU operations
            </li>
          </ul>
          <InfoBox type="info" title="NCCL Optimization">
            NCCL automatically selects the best communication path (NVLink for
            intra-node, RDMA for inter-node) and implements optimized collective
            operations like all-reduce.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Network Design Best Practices">
        <SubSection title="Bandwidth Planning">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Rule of thumb:</strong> Network
              bandwidth should match or exceed GPU memory bandwidth for
              distributed training
            </li>
            <li>
              <strong className="text-slate-200">H100 clusters:</strong> 400
              Gbps per GPU recommended for optimal scaling
            </li>
            <li>
              <strong className="text-slate-200">A100 clusters:</strong> 200
              Gbps per GPU typically sufficient
            </li>
            <li>
              <strong className="text-slate-200">Inference:</strong> 100 Gbps
              often adequate for serving workloads
            </li>
          </ul>
        </SubSection>

        <SubSection title="Latency Optimization">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Minimize switch hops (2-3 maximum for AI traffic)</li>
            <li>Use cut-through switching where possible</li>
            <li>Separate AI traffic from general datacenter traffic</li>
            <li>Tune PFC and ECN thresholds for your workload</li>
            <li>Monitor and eliminate microbursts</li>
          </ul>
        </SubSection>

        <SubSection title="Reliability Considerations">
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

      <ContentSection title="Cloud AI Networking">
        <SubSection title="Cloud Provider Capabilities">
          <ComparisonTable
            headers={[
              'Provider',
              'GPU Interconnect',
              'Network Bandwidth',
              'RDMA Support',
            ]}
            rows={[
              ['AWS (P5)', 'NVSwitch', '3.2 Tbps EFA', 'Yes (EFA)'],
              ['GCP (A3)', 'NVSwitch', '1.6 Tbps', 'Yes (gVNIC)'],
              ['Azure (ND H100)', 'NVSwitch', '3.2 Tbps', 'Yes (InfiniBand)'],
              ['OCI (BM.GPU)', 'NVSwitch', '3.2 Tbps RoCE', 'Yes (RoCE v2)'],
            ]}
          />
        </SubSection>

        <SubSection title="Cloud Networking Considerations">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Placement groups:</strong>{' '}
              Ensure GPU instances are co-located for low latency
            </li>
            <li>
              <strong className="text-slate-200">Dedicated hosts:</strong> Avoid
              noisy neighbor issues for consistent performance
            </li>
            <li>
              <strong className="text-slate-200">Network tiers:</strong> Use
              premium/enhanced networking for AI workloads
            </li>
            <li>
              <strong className="text-slate-200">Region selection:</strong>{' '}
              Choose regions with latest GPU and network hardware
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Monitoring and Troubleshooting">
        <SubSection title="Key Metrics to Monitor">
          <ComparisonTable
            headers={['Metric', 'Target', 'Alert Threshold']}
            rows={[
              ['Packet loss', '0%', '> 0.001%'],
              ['Latency (P99)', '< 10 μs', '> 50 μs'],
              ['Bandwidth utilization', '< 80%', '> 90%'],
              ['PFC pause frames', 'Minimal', 'Sustained pauses'],
              ['ECN marked packets', '< 1%', '> 5%'],
              ['Buffer utilization', '< 70%', '> 85%'],
            ]}
          />
        </SubSection>

        <SubSection title="Common Issues and Solutions">
          <ul className="list-disc list-inside space-y-3 text-slate-400">
            <li>
              <strong className="text-slate-200">PFC storms:</strong> Cascading
              pause frames. Solution: Tune PFC thresholds, implement watchdog
              timers
            </li>
            <li>
              <strong className="text-slate-200">Head-of-line blocking:</strong>{' '}
              One slow flow blocks others. Solution: Use multiple queues,
              traffic shaping
            </li>
            <li>
              <strong className="text-slate-200">Asymmetric routing:</strong>{' '}
              Packets take different paths. Solution: ECMP tuning, flow-based
              hashing
            </li>
            <li>
              <strong className="text-slate-200">MTU mismatches:</strong>{' '}
              Fragmentation kills performance. Solution: Consistent 9000-byte
              jumbo frames
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          High-performance networking is essential for AI infrastructure at
          scale. RDMA protocols like RoCE v2 provide the ultra-low latency and
          high bandwidth required for distributed training, while careful
          network design ensures these capabilities are realized in practice.
        </p>
        <p>Key takeaways:</p>
        <ul className="list-disc list-inside space-y-2 text-slate-400 mt-4">
          <li>RDMA (especially RoCE v2) is essential for AI networking</li>
          <li>
            Lossless Ethernet with PFC and ECN prevents performance degradation
          </li>
          <li>Clos topologies provide non-blocking, scalable connectivity</li>
          <li>
            Match network bandwidth to GPU capabilities (200-400 Gbps/GPU)
          </li>
          <li>Monitor continuously and tune for your specific workloads</li>
        </ul>
      </ContentSection>

      {/* Related Posts */}
      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/rdma-networking-gpu-clusters"
              className="text-blue-400 hover:text-blue-300"
            >
              RDMA Networking: The Backbone of Modern GPU Clusters →
            </a>
          </li>
          <li>
            <a
              href="/blog/multi-gpu-scaling-strategies"
              className="text-blue-400 hover:text-blue-300"
            >
              Multi-GPU Scaling Strategies →
            </a>
          </li>
          <li>
            <a
              href="/kb/networking"
              className="text-blue-400 hover:text-blue-300"
            >
              Networking Deep Dive: Full Guide →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
