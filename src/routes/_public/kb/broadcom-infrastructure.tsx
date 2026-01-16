import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
} from '@/components/kb/ContentSection'
import {
  LayeredArchitecture,
  FlowDiagram,
  ComparisonDiagram,
  StackDiagram,
  NetworkTopology,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/broadcom-infrastructure')({
  component: BroadcomInfrastructurePage,
  head: () => ({
    meta: [
      {
        title:
          'Broadcom AI Infrastructure - Networking, ASICs & Custom Accelerators | AI Infrastructure',
      },
      {
        name: 'description',
        content:
          'Complete guide to Broadcom AI infrastructure solutions: Tomahawk 6 switches, custom AI XPUs, 3.5D XDSiP technology, PCIe Gen 6, and enterprise networking for AI clusters.',
      },
      {
        name: 'keywords',
        content:
          'Broadcom AI, Tomahawk 6, AI networking, custom ASIC, AI XPU, 3.5D XDSiP, PCIe Gen 6, Ethernet AI, co-packaged optics, CPO, AI infrastructure, scale-up networking',
      },
    ],
  }),
})

function BroadcomInfrastructurePage() {
  return (
    <Layout
      title="Broadcom AI Infrastructure"
      description="Open, scalable, and power-efficient technologies for AI clusters. Discover Broadcom's next-generation AI networking, connectivity solutions, and custom accelerators (AI XPUs)."
      breadcrumb="Broadcom AI Infrastructure"
      keywords={[
        'Broadcom AI',
        'Tomahawk 6',
        'AI networking',
        'custom ASIC',
        'AI XPU',
        '3.5D XDSiP',
        'PCIe Gen 6',
        'Ethernet AI',
        'co-packaged optics',
        'CPO',
        'scale-up networking',
        'Davisson',
      ]}
      faqs={[
        {
          question: 'What is Broadcom Tomahawk 6?',
          answer:
            "Tomahawk 6 (Davisson) is the world's first 102.4 Tbps Ethernet switch, featuring third-generation co-packaged optics (CPO) and 200G SerDes technology. It's designed for scale-up and scale-out AI networking in large GPU clusters.",
        },
        {
          question: 'What are Broadcom AI XPUs?',
          answer:
            'Broadcom AI XPUs are custom AI accelerators built using the 3.5D XDSiP (eXtreme Dimension System in Package) platform technology. They enable hyperscalers and enterprises to build purpose-built AI silicon optimized for their specific workloads.',
        },
        {
          question: 'How does Broadcom enable AI infrastructure?',
          answer:
            'Broadcom provides the complete networking and connectivity stack for AI clusters: Ethernet switches (Tomahawk, Jericho), custom AI accelerators, PCIe switching, optical interconnects, and SerDes technology that enables high-bandwidth, low-latency communication between GPUs.',
        },
      ]}
    >
      <ContentSection title="Broadcom AI Infrastructure Overview">
        <p>
          Broadcom delivers the foundational networking, connectivity, and
          custom silicon technologies that power the world's largest AI
          clusters. Their solutions prioritize open standards, scalability, and
          power efficiency—critical factors as AI infrastructure scales to
          hundreds of thousands of GPUs.
        </p>

        <SubSection title="Platform Overview">
          <p>
            Broadcom's AI infrastructure portfolio spans three key areas: custom
            AI accelerators, merchant silicon networking, and high-speed
            connectivity solutions.
          </p>

          <LayeredArchitecture
            title="Broadcom AI Infrastructure Stack"
            description="Complete technology stack enabling AI clusters from custom silicon to optical interconnects."
            layers={[
              {
                id: 'accelerators',
                label: 'Custom AI Accelerators (XPUs)',
                description:
                  'Purpose-built AI silicon using 3.5D XDSiP platform technology.',
                items: [
                  '3.5D XDSiP Platform',
                  'Custom AI XPUs',
                  'HBM Integration',
                  'Advanced Packaging',
                ],
                color: 'rose',
              },
              {
                id: 'networking',
                label: 'AI Networking Silicon',
                description:
                  'Industry-leading Ethernet switches for scale-up and scale-out.',
                items: [
                  'Tomahawk 6 (102.4T)',
                  'Jericho3AI',
                  'Ramon3',
                  'Memory Buffers',
                ],
                color: 'blue',
              },
              {
                id: 'connectivity',
                label: 'High-Speed Connectivity',
                description:
                  'PCIe switching and SerDes technology for GPU interconnect.',
                items: ['PCIe Gen 6', '200G SerDes', 'Condor DSP', 'Retimers'],
                color: 'indigo',
              },
              {
                id: 'optics',
                label: 'Optical Interconnects',
                description:
                  'Co-packaged optics and DSP technology for long-reach AI networking.',
                items: [
                  'Co-Packaged Optics (CPO)',
                  'Sian3 DSP',
                  '200G VCSEL',
                  'Pluggable Optics',
                ],
                color: 'violet',
              },
              {
                id: 'software',
                label: 'Software & Standards',
                description:
                  'Open standards and software enabling interoperability.',
                items: [
                  'Scale-Up Ethernet (SUE)',
                  'Open AI Server Interconnect',
                  'SONiC Support',
                  'SDK & APIs',
                ],
                color: 'emerald',
              },
            ]}
          />
        </SubSection>

        <SubSection title="Key Technologies">
          <ComparisonTable
            headers={['Technology', 'Purpose', 'Key Specifications']}
            rows={[
              [
                'Tomahawk 6 (Davisson)',
                '102.4 Tbps Ethernet switch',
                '3rd Gen CPO, 200G SerDes, multilayer switching',
              ],
              [
                '3.5D XDSiP Platform',
                'Custom AI accelerator packaging',
                'Multi-dimensional stacked die, HBM integration',
              ],
              [
                'Sian3 DSP',
                '1.6T optical transceiver PHY',
                '3nm CMOS, 8:8 PAM-4, integrated laser driver',
              ],
              [
                'PCIe Gen 6 Solutions',
                'GPU-to-GPU connectivity',
                '64 GT/s, PAM-4 signaling, CXL support',
              ],
              [
                'Jericho3AI',
                'AI-optimized routing',
                'Deep buffers, adaptive routing, telemetry',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Tomahawk 6: World's First 102.4 Tbps Switch">
        <p>
          Tomahawk 6 (codenamed Davisson) represents a generational leap in
          Ethernet switching capacity. As the world's first 102.4 Tbps switch,
          it doubles the bandwidth of its predecessor while introducing
          third-generation co-packaged optics for unprecedented power
          efficiency.
        </p>

        <InfoBox type="tip" title="Why Tomahawk 6 Matters for AI">
          AI clusters require massive east-west bandwidth between GPUs. Tomahawk
          6's 102.4 Tbps capacity can connect 256 GPUs at 400G each, or 128 GPUs
          at 800G—enabling the scale needed for training frontier models.
        </InfoBox>

        <SubSection title="Tomahawk 6 Architecture">
          <FlowDiagram
            title="Tomahawk 6 Data Flow"
            description="How Tomahawk 6 enables high-bandwidth AI networking with co-packaged optics."
            steps={[
              {
                id: 'ingress',
                label: 'Ingress Ports',
                description:
                  '256× 400G or 128× 800G ports with integrated CPO modules.',
                icon: 'server',
                color: 'blue',
              },
              {
                id: 'fabric',
                label: 'Switch Fabric',
                description:
                  '102.4 Tbps non-blocking crossbar with deep buffers for lossless operation.',
                icon: 'cpu',
                color: 'indigo',
              },
              {
                id: 'serdes',
                label: '200G SerDes',
                description:
                  'Industry-leading 200 Gbps per lane SerDes with PAM-4 signaling.',
                icon: 'fast',
                color: 'violet',
              },
              {
                id: 'cpo',
                label: 'Co-Packaged Optics',
                description:
                  '3rd Gen CPO eliminates pluggable transceivers, reducing power 30%.',
                icon: 'globe',
                color: 'emerald',
              },
            ]}
            direction="horizontal"
            animated={true}
          />
        </SubSection>

        <SubSection title="Tomahawk Generation Comparison">
          <ComparisonDiagram
            title="Tomahawk Switch Evolution"
            description="Compare Tomahawk generations for AI networking deployments."
            options={[
              {
                id: 'th4',
                label: 'Tomahawk 4',
                description: 'Previous generation',
                color: 'amber',
              },
              {
                id: 'th5',
                label: 'Tomahawk 5',
                description: 'Current production',
                color: 'blue',
              },
              {
                id: 'th6',
                label: 'Tomahawk 6',
                description: 'Latest generation',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'Total Bandwidth',
                values: {
                  th4: '25.6 Tbps',
                  th5: '51.2 Tbps',
                  th6: '102.4 Tbps',
                },
              },
              {
                feature: 'SerDes Speed',
                values: {
                  th4: '50G',
                  th5: '100G',
                  th6: '200G',
                },
              },
              {
                feature: 'Port Density (400G)',
                values: {
                  th4: '64 ports',
                  th5: '128 ports',
                  th6: '256 ports',
                },
              },
              {
                feature: 'Port Density (800G)',
                values: {
                  th4: 'N/A',
                  th5: '64 ports',
                  th6: '128 ports',
                },
              },
              {
                feature: 'Co-Packaged Optics',
                values: {
                  th4: 'No',
                  th5: '2nd Gen (optional)',
                  th6: '3rd Gen (native)',
                },
              },
              {
                feature: 'Power Efficiency',
                values: {
                  th4: 'Baseline',
                  th5: '+20%',
                  th6: '+50%',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="Co-Packaged Optics (CPO)">
          <p>
            Tomahawk 6 features third-generation co-packaged optics, integrating
            optical engines directly into the switch package. This eliminates
            the need for pluggable transceivers, dramatically reducing power
            consumption and enabling higher port densities.
          </p>

          <ComparisonTable
            headers={['Aspect', 'Pluggable Optics', 'Co-Packaged Optics']}
            rows={[
              ['Power per port', '15-20W', '8-12W'],
              ['Reach', 'Up to 10km', 'Up to 2km (optimized for DC)'],
              ['Density', 'Limited by faceplate', '2-3× higher'],
              ['Serviceability', 'Hot-swappable', 'Board-level replacement'],
              ['Cost at scale', 'Higher', '30-40% lower'],
              ['Best for', 'Diverse deployments', 'Hyperscale AI clusters'],
            ]}
          />

          <InfoBox type="info" title="CPO Trade-offs">
            Co-packaged optics optimize for hyperscale data center deployments
            where reach requirements are under 2km. For longer distances or
            deployments requiring hot-swap capability, pluggable optics remain
            the better choice.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Custom AI Accelerators (XPUs)">
        <p>
          Broadcom's custom silicon division enables hyperscalers and
          enterprises to build purpose-built AI accelerators optimized for their
          specific workloads. The 3.5D XDSiP platform provides the advanced
          packaging technology needed for next-generation AI chips.
        </p>

        <SubSection title="3.5D XDSiP Platform Technology">
          <p>
            XDSiP (eXtreme Dimension System in Package) is Broadcom's innovative
            multi-dimensional stacked die platform for building custom AI XPUs.
            It combines advanced 2.5D and 3D packaging techniques to maximize
            compute density and memory bandwidth.
          </p>

          <StackDiagram
            title="3.5D XDSiP Architecture"
            description="Multi-dimensional packaging enabling next-generation AI accelerators."
            layers={[
              {
                id: 'compute',
                label: 'Compute Chiplets',
                description:
                  'Custom AI compute dies optimized for specific workloads.',
                items: [
                  'Tensor Cores',
                  'Matrix Units',
                  'Custom Accelerators',
                  'AI Engines',
                ],
                color: 'rose',
              },
              {
                id: 'hbm',
                label: 'HBM Memory Stack',
                description:
                  'High Bandwidth Memory providing TB/s memory bandwidth.',
                items: ['HBM3', 'HBM3e', '8-12 stacks', '96-144 GB'],
                color: 'blue',
              },
              {
                id: 'interposer',
                label: 'Silicon Interposer',
                description:
                  '2.5D interposer connecting compute and memory with high bandwidth.',
                items: [
                  'CoWoS-S',
                  'High-density routing',
                  'Power delivery',
                  'Thermal management',
                ],
                color: 'indigo',
              },
              {
                id: 'io',
                label: 'I/O Chiplets',
                description: 'High-speed I/O for external connectivity.',
                items: [
                  'PCIe Gen 6',
                  'Ethernet',
                  'Custom Interconnect',
                  'SerDes',
                ],
                color: 'violet',
              },
              {
                id: 'package',
                label: 'Advanced Package',
                description:
                  'Organic substrate with advanced thermal solution.',
                items: [
                  'Large body package',
                  'Integrated heat spreader',
                  'Power delivery network',
                ],
                color: 'emerald',
              },
            ]}
            direction="down"
          />
        </SubSection>

        <SubSection title="Custom XPU Benefits">
          <ComparisonDiagram
            title="Custom XPU vs Off-the-Shelf GPU"
            description="Compare the advantages of custom AI accelerators for specific workloads."
            options={[
              {
                id: 'gpu',
                label: 'Off-the-Shelf GPU',
                description: 'General-purpose AI accelerator',
                color: 'amber',
              },
              {
                id: 'xpu',
                label: 'Custom XPU',
                description: 'Purpose-built accelerator',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'Workload Optimization',
                values: {
                  gpu: 'General purpose',
                  xpu: 'Workload-specific',
                },
              },
              {
                feature: 'Power Efficiency',
                values: {
                  gpu: 'Baseline',
                  xpu: '2-3× better',
                },
              },
              {
                feature: 'TCO at Scale',
                values: {
                  gpu: 'Higher',
                  xpu: '40-60% lower',
                },
              },
              {
                feature: 'Time to Market',
                values: {
                  gpu: 'Immediate',
                  xpu: '18-24 months',
                },
              },
              {
                feature: 'Software Ecosystem',
                values: {
                  gpu: 'Mature (CUDA)',
                  xpu: 'Custom development',
                },
              },
              {
                feature: 'Best For',
                values: {
                  gpu: 'Diverse workloads',
                  xpu: 'Hyperscale inference',
                },
              },
            ]}
          />

          <InfoBox type="tip" title="Who Uses Custom XPUs?">
            Major hyperscalers (Google TPU, Amazon Trainium/Inferentia,
            Microsoft Maia) partner with companies like Broadcom to build custom
            AI accelerators. These chips are optimized for their specific
            inference workloads, achieving better performance per watt than
            general-purpose GPUs.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="PCIe Gen 6 & Server Interconnect">
        <p>
          Broadcom's PCIe solutions provide the critical connectivity between
          GPUs, CPUs, and network adapters within AI servers. PCIe Gen 6 doubles
          bandwidth to 64 GT/s, essential for feeding data to high-performance
          accelerators.
        </p>

        <SubSection title="PCIe Evolution for AI">
          <ComparisonTable
            headers={['Generation', 'Data Rate', 'x16 Bandwidth', 'Encoding']}
            rows={[
              ['PCIe 4.0', '16 GT/s', '32 GB/s', 'NRZ'],
              ['PCIe 5.0', '32 GT/s', '64 GB/s', 'NRZ'],
              ['PCIe 6.0', '64 GT/s', '128 GB/s', 'PAM-4'],
              ['PCIe 7.0 (future)', '128 GT/s', '256 GB/s', 'PAM-4'],
            ]}
          />
        </SubSection>

        <SubSection title="Open AI Server Interconnect">
          <p>
            Broadcom champions open standards for AI server connectivity,
            enabling interoperability and avoiding vendor lock-in. Their PCIe
            switching solutions support the Open AI Server Interconnect
            initiative.
          </p>

          <NetworkTopology
            title="PCIe Switching Architecture"
            description="How PCIe switches enable flexible GPU-to-GPU connectivity within AI servers."
            nodes={[
              {
                id: 'cpu0',
                label: 'CPU 0',
                description: 'Host processor managing system resources.',
                icon: 'cpu',
                x: 50,
                y: 50,
                color: 'blue',
              },
              {
                id: 'cpu1',
                label: 'CPU 1',
                description: 'Second host processor for NUMA configuration.',
                icon: 'cpu',
                x: 50,
                y: 150,
                color: 'blue',
              },
              {
                id: 'switch',
                label: 'PCIe Switch',
                description:
                  'Broadcom PCIe Gen 6 switch enabling any-to-any GPU connectivity.',
                icon: 'server',
                x: 200,
                y: 100,
                color: 'violet',
              },
              {
                id: 'gpu0',
                label: 'GPU 0-1',
                description: 'AI accelerators connected via PCIe Gen 6.',
                icon: 'cpu',
                x: 350,
                y: 30,
                color: 'emerald',
              },
              {
                id: 'gpu1',
                label: 'GPU 2-3',
                description:
                  'Additional GPU pair with full switch connectivity.',
                icon: 'cpu',
                x: 350,
                y: 100,
                color: 'emerald',
              },
              {
                id: 'gpu2',
                label: 'GPU 4-5',
                description: 'Third GPU pair in the server.',
                icon: 'cpu',
                x: 350,
                y: 170,
                color: 'emerald',
              },
              {
                id: 'nic',
                label: 'Network',
                description:
                  '400G/800G network adapter for cluster connectivity.',
                icon: 'globe',
                x: 480,
                y: 100,
                color: 'amber',
              },
            ]}
            connections={[
              { from: 'cpu0', to: 'switch', label: 'Gen6' },
              { from: 'cpu1', to: 'switch', label: 'Gen6' },
              { from: 'switch', to: 'gpu0', animated: true },
              { from: 'switch', to: 'gpu1', animated: true },
              { from: 'switch', to: 'gpu2', animated: true },
              { from: 'switch', to: 'nic' },
            ]}
            height={220}
          />
        </SubSection>

        <InfoBox type="info" title="CXL Support">
          Broadcom's PCIe Gen 6 solutions also support CXL (Compute Express
          Link), enabling memory pooling and coherent interconnect between CPUs
          and accelerators—important for emerging AI architectures.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Optical Interconnects">
        <p>
          As AI clusters scale to thousands of GPUs, optical interconnects
          become essential for maintaining bandwidth over distance. Broadcom
          leads in three core optical technologies: DSPs, VCSELs, and
          co-packaged optics.
        </p>

        <SubSection title="Sian3 DSP">
          <p>
            The Sian3 is Broadcom's latest optical DSP (Digital Signal
            Processor), enabling 1.6 Tbps optical transceivers for AI
            networking.
          </p>

          <ComparisonTable
            headers={['Specification', 'Sian3', 'Previous Gen']}
            rows={[
              ['Aggregate Bandwidth', '1.6 Tbps', '800 Gbps'],
              ['Lanes', '8×200G', '8×100G'],
              ['Process Node', '3nm', '5nm'],
              ['Modulation', 'PAM-4', 'PAM-4'],
              ['Power', '< 8W', '< 12W'],
              ['Integrated Laser Driver', 'Yes', 'No'],
            ]}
          />
        </SubSection>

        <SubSection title="200G VCSEL Technology">
          <p>
            Broadcom's 200G VCSEL (Vertical-Cavity Surface-Emitting Laser)
            technology enables short-reach optical links at unprecedented
            speeds, ideal for rack-to-rack connectivity in AI clusters.
          </p>

          <InfoBox type="tip" title="VCSEL vs Single-Mode">
            VCSELs are cost-effective for short reaches (up to 100m) common in
            AI clusters. For longer distances, single-mode optics with Sian3
            DSPs provide the necessary reach.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Scale-Up Ethernet (SUE)">
        <p>
          Broadcom is a founding member of the Scale-Up Ethernet initiative,
          working with AMD, ARM, Arista, Cisco, HPE, Marvell, Meta, Microsoft,
          NVIDIA, OpenAI, and Oracle to advance Ethernet for scale-up AI
          infrastructure.
        </p>

        <SubSection title="What is Scale-Up Ethernet?">
          <p>
            Scale-Up Ethernet (SUE) is a standards-based specification for
            high-performance XPU interconnect. It extends Ethernet to provide
            the low-latency, high-bandwidth connectivity traditionally
            associated with proprietary interconnects like NVLink.
          </p>

          <ComparisonDiagram
            title="Scale-Up Ethernet vs Traditional Approaches"
            description="Compare SUE with proprietary and traditional Ethernet interconnects."
            options={[
              {
                id: 'proprietary',
                label: 'Proprietary',
                description: 'NVLink, custom fabrics',
                color: 'amber',
              },
              {
                id: 'ethernet',
                label: 'Traditional Ethernet',
                description: 'Standard RoCE v2',
                color: 'blue',
              },
              {
                id: 'sue',
                label: 'Scale-Up Ethernet',
                description: 'Next-gen standard',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'Latency',
                values: {
                  proprietary: '< 1 μs',
                  ethernet: '2-5 μs',
                  sue: '< 1 μs',
                },
              },
              {
                feature: 'Bandwidth/Link',
                values: {
                  proprietary: '900 GB/s',
                  ethernet: '400 Gbps',
                  sue: '800 Gbps+',
                },
              },
              {
                feature: 'Vendor Lock-in',
                values: {
                  proprietary: 'High',
                  ethernet: 'None',
                  sue: 'None',
                },
              },
              {
                feature: 'Ecosystem',
                values: {
                  proprietary: 'Single vendor',
                  ethernet: 'Broad',
                  sue: 'Growing',
                },
              },
              {
                feature: 'Cost',
                values: {
                  proprietary: 'Premium',
                  ethernet: 'Commodity',
                  sue: 'Competitive',
                },
              },
            ]}
          />
        </SubSection>

        <InfoBox type="info" title="Industry Collaboration">
          The Scale-Up Ethernet initiative represents unprecedented
          collaboration between competitors to create open standards for AI
          infrastructure. This benefits the entire industry by reducing costs
          and enabling innovation.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Jericho3AI: AI-Optimized Routing">
        <p>
          While Tomahawk handles leaf switching, Broadcom's Jericho3AI provides
          the spine-layer routing optimized for AI workloads with deep buffers
          and adaptive routing.
        </p>

        <SubSection title="Jericho3AI Features">
          <ComparisonTable
            headers={['Feature', 'Benefit', 'AI Use Case']}
            rows={[
              [
                'Deep Packet Buffers',
                'Absorb traffic bursts',
                'Gradient synchronization spikes',
              ],
              [
                'Adaptive Routing',
                'Dynamic path selection',
                'Avoid congested links',
              ],
              [
                'In-Network Telemetry',
                'Real-time visibility',
                'Identify bottlenecks',
              ],
              [
                'Programmable Pipeline',
                'Custom packet processing',
                'AI-specific optimizations',
              ],
              [
                'Large Routing Tables',
                'Scale to massive clusters',
                '100K+ GPU deployments',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Tomahawk + Jericho Architecture">
          <NetworkTopology
            title="Two-Tier AI Network Fabric"
            description="Tomahawk leaf switches with Jericho3AI spine for large-scale AI clusters."
            nodes={[
              {
                id: 'spine1',
                label: 'Jericho3AI',
                description:
                  'Spine switch with deep buffers and adaptive routing.',
                icon: 'globe',
                x: 150,
                y: 30,
                color: 'violet',
              },
              {
                id: 'spine2',
                label: 'Jericho3AI',
                description: 'Redundant spine for fault tolerance.',
                icon: 'globe',
                x: 350,
                y: 30,
                color: 'violet',
              },
              {
                id: 'leaf1',
                label: 'Tomahawk 6',
                description: 'Leaf switch connecting GPU nodes.',
                icon: 'server',
                x: 80,
                y: 120,
                color: 'blue',
              },
              {
                id: 'leaf2',
                label: 'Tomahawk 6',
                description: 'Second leaf switch pod.',
                icon: 'server',
                x: 250,
                y: 120,
                color: 'blue',
              },
              {
                id: 'leaf3',
                label: 'Tomahawk 6',
                description: 'Third leaf switch pod.',
                icon: 'server',
                x: 420,
                y: 120,
                color: 'blue',
              },
              {
                id: 'gpu1',
                label: 'GPU Nodes',
                description: '32-64 GPU servers per leaf.',
                icon: 'cpu',
                x: 80,
                y: 200,
                color: 'emerald',
              },
              {
                id: 'gpu2',
                label: 'GPU Nodes',
                description: 'High-bandwidth uplinks to leaf.',
                icon: 'cpu',
                x: 250,
                y: 200,
                color: 'emerald',
              },
              {
                id: 'gpu3',
                label: 'GPU Nodes',
                description: 'Rail-optimized placement.',
                icon: 'cpu',
                x: 420,
                y: 200,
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
              { from: 'leaf1', to: 'gpu1', animated: true },
              { from: 'leaf2', to: 'gpu2', animated: true },
              { from: 'leaf3', to: 'gpu3', animated: true },
            ]}
            height={260}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Deployment Considerations">
        <SubSection title="When to Choose Broadcom">
          <ComparisonTable
            headers={['Scenario', 'Recommendation', 'Key Products']}
            rows={[
              [
                'Hyperscale AI clusters',
                'Tomahawk 6 + Jericho3AI',
                'BCM78919, BCM88890',
              ],
              [
                'Custom AI accelerators',
                '3.5D XDSiP platform',
                'Custom engagement',
              ],
              [
                'High-density inference',
                'PCIe Gen 6 switching',
                'PEX switches',
              ],
              ['Long-reach optics', 'Sian3 DSP modules', 'BCM83628'],
              [
                'Open networking',
                'SONiC-compatible switches',
                'Memory buffers',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Integration with NVIDIA">
          <p>
            Broadcom networking solutions are fully compatible with NVIDIA GPU
            infrastructure. Many of the world's largest AI clusters use Broadcom
            switches to connect NVIDIA GPUs.
          </p>

          <InfoBox type="tip" title="Complementary Technologies">
            Broadcom provides the network fabric (Tomahawk, Jericho) while
            NVIDIA provides the compute (GPUs) and intra-node interconnect
            (NVLink). Together, they enable the largest AI training clusters.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Getting Started">
        <SubSection title="Resources">
          <ComparisonTable
            headers={['Resource', 'Description', 'Link']}
            rows={[
              [
                'AI Solutions Portal',
                'Overview of AI infrastructure solutions',
                <a
                  key="ai-solutions"
                  href="https://www.broadcom.com/solutions/artificial-intelligence"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  broadcom.com/ai-solutions
                </a>,
              ],
              [
                'Tomahawk Product Page',
                'Detailed switch specifications',
                <a
                  key="switching"
                  href="https://www.broadcom.com/products/ethernet-connectivity/switching"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  broadcom.com/switching
                </a>,
              ],
              [
                'Custom Silicon',
                '3.5D XDSiP platform information',
                <a
                  key="custom-silicon"
                  href="https://www.broadcom.com/products/custom-silicon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  broadcom.com/custom-silicon
                </a>,
              ],
              [
                'Technical Blog',
                'Engineering insights and updates',
                <a
                  key="blog"
                  href="https://www.broadcom.com/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  broadcom.com/blog
                </a>,
              ],
            ]}
          />
        </SubSection>

        <FlowDiagram
          title="Engagement Path"
          description="How to evaluate and deploy Broadcom AI infrastructure."
          steps={[
            {
              id: 'assess',
              label: 'Assess Requirements',
              description:
                'Define cluster size, bandwidth needs, and timeline.',
              icon: 'search',
              color: 'blue',
            },
            {
              id: 'design',
              label: 'Architecture Design',
              description: 'Work with Broadcom to design optimal topology.',
              icon: 'settings',
              color: 'indigo',
            },
            {
              id: 'validate',
              label: 'Validate & Test',
              description: 'Lab validation with reference designs.',
              icon: 'server',
              color: 'violet',
            },
            {
              id: 'deploy',
              label: 'Deploy at Scale',
              description: 'Production deployment with ongoing support.',
              icon: 'globe',
              color: 'emerald',
            },
          ]}
          direction="horizontal"
          animated={true}
        />
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-rose-500/10 to-blue-500/10 border border-rose-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Networking →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn more about AI networking fundamentals, RDMA protocols, and
          network optimization for GPU clusters.
        </p>
        <a
          href="/kb/networking"
          className="text-rose-400 hover:text-rose-300 font-medium"
        >
          Continue to Networking →
        </a>
      </div>
    </Layout>
  )
}
