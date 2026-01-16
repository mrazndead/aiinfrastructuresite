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
  '/_public/blog/rdma-networking-gpu-clusters',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      { title: 'RDMA Networking: The Backbone of Modern GPU Clusters' },
      {
        name: 'description',
        content:
          'Understanding RDMA, RoCE v2, and InfiniBand for ultra-low latency AI training and inference.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog/rdma-networking-gpu-clusters'),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="RDMA Networking: The Backbone of Modern GPU Clusters"
      description="Understanding RDMA, RoCE v2, and InfiniBand for ultra-low latency AI training and inference."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>December 30, 2024</span>
          <span>•</span>
          <span>17 min read</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['RDMA', 'Networking', 'GPU'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ContentSection title="What is RDMA?">
        <p>
          Remote Direct Memory Access (RDMA) allows one computer to directly
          access the memory of another without involving either CPU. This
          bypasses the operating system kernel, eliminating the overhead that
          makes traditional networking slow for AI workloads.
        </p>
        <SubSection title="Key Benefits">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Zero-copy:</strong> Data moves
              directly between application memory and network
            </li>
            <li>
              <strong className="text-slate-200">Kernel bypass:</strong> No
              system calls, no context switches
            </li>
            <li>
              <strong className="text-slate-200">CPU offload:</strong> Network
              adapter handles protocol processing
            </li>
            <li>
              <strong className="text-slate-200">Ultra-low latency:</strong>{' '}
              1-10 microseconds vs 100+ for TCP
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="RDMA Protocols Compared">
        <ComparisonTable
          headers={['Protocol', 'Transport', 'Latency', 'Deployment']}
          rows={[
            [
              'InfiniBand',
              'Native IB fabric',
              '1-2 μs',
              'Dedicated HPC clusters',
            ],
            ['RoCE v2', 'Ethernet + UDP', '2-5 μs', 'Enterprise data centers'],
            ['iWARP', 'Ethernet + TCP', '5-10 μs', 'WAN, lossy networks'],
          ]}
        />
        <InfoBox type="info" title="RoCE v2 Dominance">
          RoCE v2 has become the standard for cloud AI infrastructure. It
          provides InfiniBand-like performance over standard Ethernet, enabling
          deployment in existing data centers without specialized fabric.
        </InfoBox>
      </ContentSection>

      <ContentSection title="RDMA for AI Training">
        <SubSection title="Why AI Needs RDMA">
          <p>
            Distributed training requires frequent gradient synchronization
            across GPUs. During each training step:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Each GPU computes gradients locally</li>
            <li>Gradients must be aggregated across all GPUs (all-reduce)</li>
            <li>This happens every few hundred milliseconds</li>
            <li>Network latency directly impacts training speed</li>
          </ul>
        </SubSection>

        <SubSection title="Performance Impact">
          <ComparisonTable
            headers={[
              'Network Type',
              'All-Reduce Time (8 GPUs)',
              'Training Overhead',
            ]}
            rows={[
              ['TCP/IP (25 Gbps)', '50-100 ms', '30-50%'],
              ['RoCE v2 (100 Gbps)', '5-10 ms', '5-10%'],
              ['RoCE v2 (200 Gbps)', '2-5 ms', '2-5%'],
              ['InfiniBand HDR', '1-3 ms', '1-3%'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="GPUDirect Technologies">
        <SubSection title="GPUDirect RDMA">
          <p>
            Enables direct data transfer between GPU memory and network adapter,
            bypassing CPU and system memory entirely.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Network adapter reads/writes GPU memory directly</li>
            <li>Eliminates PCIe round-trips through CPU</li>
            <li>Essential for multi-node GPU training</li>
          </ul>
        </SubSection>

        <SubSection title="GPUDirect Storage">
          <p>Direct path between GPU memory and NVMe storage:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Faster checkpoint loading</li>
            <li>Reduced data loading latency</li>
            <li>Lower CPU utilization</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Implementing RDMA">
        <SubSection title="Hardware Requirements">
          <ComparisonTable
            headers={['Component', 'Requirement', 'Examples']}
            rows={[
              [
                'Network Adapter',
                'RDMA-capable NIC',
                'NVIDIA ConnectX-7, Broadcom P2100G',
              ],
              [
                'Switch',
                'Lossless Ethernet support',
                'NVIDIA Spectrum, Arista 7800',
              ],
              ['GPU', 'GPUDirect support', 'NVIDIA A100, H100'],
              ['Driver', 'RDMA drivers', 'MLNX_OFED, inbox drivers'],
            ]}
          />
        </SubSection>

        <SubSection title="Software Stack">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">NCCL:</strong> NVIDIA's
              collective communication library
            </li>
            <li>
              <strong className="text-slate-200">UCX:</strong> Unified
              communication framework
            </li>
            <li>
              <strong className="text-slate-200">MPI:</strong> Message Passing
              Interface implementations
            </li>
            <li>
              <strong className="text-slate-200">libfabric:</strong> OpenFabrics
              interfaces
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Lossless Networking">
        <p>
          RDMA requires lossless networking—any packet loss causes expensive
          retransmissions.
        </p>
        <SubSection title="Key Technologies">
          <ComparisonTable
            headers={['Technology', 'Purpose', 'Configuration']}
            rows={[
              [
                'PFC',
                'Pause traffic to prevent drops',
                'Per-priority flow control',
              ],
              [
                'ECN',
                'Early congestion notification',
                'Mark packets, reduce rate',
              ],
              ['DCQCN', 'Congestion control', 'Hardware-based rate limiting'],
              ['Deep buffers', 'Absorb traffic bursts', 'Switch buffer sizing'],
            ]}
          />
        </SubSection>
        <InfoBox type="warning" title="PFC Storm Risk">
          Misconfigured PFC can cause network-wide pauses (PFC storms).
          Implement watchdog timers and careful threshold tuning.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Best Practices">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">Dedicated RDMA network:</strong>{' '}
            Separate AI traffic from general datacenter traffic
          </li>
          <li>
            <strong className="text-slate-200">Jumbo frames:</strong> Enable
            9000-byte MTU for efficiency
          </li>
          <li>
            <strong className="text-slate-200">DSCP marking:</strong> Prioritize
            RDMA traffic
          </li>
          <li>
            <strong className="text-slate-200">Monitoring:</strong> Track PFC
            pauses, ECN marks, and retransmissions
          </li>
          <li>
            <strong className="text-slate-200">Testing:</strong> Validate
            performance with ib_write_bw, perftest tools
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          RDMA networking is essential for efficient distributed AI training.
          RoCE v2 provides the best balance of performance and deployability for
          most organizations. Invest in proper network design and monitoring to
          realize the full benefits.
        </p>
      </ContentSection>

      <div className="mt-16 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Related Articles
        </h3>
        <ul className="space-y-2">
          <li>
            <a
              href="/blog/high-performance-networking-ai-clusters"
              className="text-blue-400 hover:text-blue-300"
            >
              High-Performance Networking for AI →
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
        </ul>
      </div>
    </Layout>
  )
}
