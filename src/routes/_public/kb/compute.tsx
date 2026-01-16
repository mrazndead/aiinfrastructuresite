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
  ComparisonDiagram,
  RadarChart,
  NetworkTopology,
  FlowDiagram,
  MetricsDashboard,
  StackDiagram,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/compute')({
  component: ComputePage,
})

function ComputePage() {
  return (
    <Layout
      title="Compute"
      description="GPU selection, VRAM planning, multi-GPU scaling, custom ASICs, and cost optimization strategies for AI workloads."
      breadcrumb="Compute"
      keywords={[
        'GPU computing',
        'NVIDIA GPU',
        'H100',
        'A100',
        'VRAM planning',
        'multi-GPU',
        'tensor parallelism',
        'CUDA',
        'AI compute',
        'GPU selection guide',
        'DGX systems',
        'custom ASIC',
        'AI accelerator',
        'Broadcom XDSiP',
        'TPU',
      ]}
      faqs={[
        {
          question: 'How much VRAM do I need for LLM inference?',
          answer:
            'VRAM requirements depend on model size and precision. A 7B parameter model needs ~14GB at FP16, ~7GB at INT8, or ~4GB at INT4. Add 20-30% overhead for KV cache and activations.',
        },
        {
          question: "What's the difference between H100 and A100?",
          answer:
            "H100 offers ~3x the performance of A100 for transformer workloads due to the Transformer Engine and higher memory bandwidth. H100 has 80GB HBM3 vs A100's 80GB HBM2e, with significantly faster interconnects.",
        },
        {
          question: 'Should I use consumer or datacenter GPUs?',
          answer:
            'Consumer GPUs (RTX 4090) are great for development with 24GB VRAM at ~$1,600. Datacenter GPUs (A100, H100) offer more VRAM, better reliability, and features like NVLink for production workloads.',
        },
      ]}
    >
      <ContentSection title="CPU vs GPU vs TPU">
        <p>
          Different compute types excel at different AI workloads. Understanding
          their strengths helps you make cost-effective infrastructure
          decisions.
        </p>

        <RadarChart
          title="Compute Type Comparison"
          description="Compare different compute types across key dimensions. Click legend items to focus."
          labels={[
            'Throughput',
            'Latency',
            'Cost Efficiency',
            'Availability',
            'Flexibility',
            'Ease of Use',
          ]}
          datasets={[
            {
              id: 'cpu',
              label: 'CPU',
              data: [30, 60, 90, 100, 95, 100],
              color: 'blue',
            },
            {
              id: 'gpu',
              label: 'GPU (Datacenter)',
              data: [95, 85, 70, 60, 80, 70],
              color: 'emerald',
            },
            {
              id: 'tpu',
              label: 'TPU',
              data: [100, 80, 75, 40, 50, 50],
              color: 'violet',
            },
            {
              id: 'custom',
              label: 'Custom (Groq)',
              data: [90, 100, 50, 30, 40, 60],
              color: 'amber',
            },
          ]}
          maxValue={100}
        />

        <SubSection title="Compute Type Comparison">
          <ComparisonTable
            headers={['Type', 'Best For', 'Throughput', 'Cost', 'Availability']}
            rows={[
              [
                'CPU',
                'Small models, preprocessing',
                'Low',
                'Low',
                'Everywhere',
              ],
              [
                'GPU (Consumer)',
                'Development, small inference',
                'Medium',
                'Medium',
                'Easy',
              ],
              [
                'GPU (Datacenter)',
                'Production inference, training',
                'High',
                'High',
                'Limited',
              ],
              ['TPU', 'Large-scale training', 'Very high', 'High', 'GCP only'],
              [
                'Custom (Groq, etc.)',
                'Ultra-low latency inference',
                'Very high',
                'Premium',
                'Limited',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="When to Use Each">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">CPU only:</strong> Embedding
              generation, small models (&lt;1B params), preprocessing
            </li>
            <li>
              <strong className="text-slate-200">Consumer GPU:</strong> Local
              development, fine-tuning small models, low-traffic inference
            </li>
            <li>
              <strong className="text-slate-200">Datacenter GPU:</strong>{' '}
              Production inference, training, high-throughput workloads
            </li>
            <li>
              <strong className="text-slate-200">TPU:</strong> Training very
              large models, Google Cloud native workloads
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="NVIDIA GPU Architecture">
        <p>
          Understanding NVIDIA's GPU architecture helps you select the right
          hardware for your AI workloads. Each generation brings significant
          improvements in AI performance.
        </p>

        <SubSection title="GPU Generations for AI">
          <ComparisonTable
            headers={['Architecture', 'Key GPUs', 'AI Features', 'Best For']}
            rows={[
              [
                'Hopper (2022)',
                'H100, H200',
                'Transformer Engine, FP8, HBM3',
                'Latest AI training & inference',
              ],
              [
                'Ada Lovelace (2022)',
                'RTX 4090, L4, L40S',
                '4th Gen Tensor Cores, DLSS 3',
                'Consumer & inference optimized',
              ],
              [
                'Ampere (2020)',
                'A100, A10G, RTX 3090',
                '3rd Gen Tensor Cores, TF32',
                'Production workhorse',
              ],
              [
                'Turing (2018)',
                'T4, RTX 2080',
                '1st Gen Tensor Cores',
                'Legacy inference',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="NVIDIA DGX Systems">
          <p>
            For enterprise AI at scale, NVIDIA DGX systems provide purpose-built
            infrastructure with optimized networking and software stack.
          </p>

          <ComparisonDiagram
            title="DGX System Comparison"
            description="Compare NVIDIA DGX platforms for enterprise AI workloads."
            options={[
              {
                id: 'dgxh100',
                label: 'DGX H100',
                description: 'Latest generation, highest performance',
                color: 'violet',
              },
              {
                id: 'dgxa100',
                label: 'DGX A100',
                description: 'Proven production platform',
                color: 'blue',
              },
              {
                id: 'dgxstation',
                label: 'DGX Station',
                description: 'Workstation form factor',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'GPUs',
                values: {
                  dgxh100: '8× H100 80GB',
                  dgxa100: '8× A100 80GB',
                  dgxstation: '4× A100 80GB',
                },
              },
              {
                feature: 'Total VRAM',
                values: {
                  dgxh100: '640 GB',
                  dgxa100: '640 GB',
                  dgxstation: '320 GB',
                },
              },
              {
                feature: 'GPU Interconnect',
                values: {
                  dgxh100: 'NVLink 4.0 (900 GB/s)',
                  dgxa100: 'NVLink 3.0 (600 GB/s)',
                  dgxstation: 'NVLink 3.0',
                },
              },
              {
                feature: 'AI Performance',
                values: {
                  dgxh100: '32 PFLOPS FP8',
                  dgxa100: '5 PFLOPS FP16',
                  dgxstation: '2.5 PFLOPS FP16',
                },
              },
              {
                feature: 'Best For',
                values: {
                  dgxh100: 'Large model training',
                  dgxa100: 'Production inference',
                  dgxstation: 'Research & development',
                },
              },
            ]}
          />

          <InfoBox type="info" title="DGX Cloud">
            NVIDIA DGX Cloud provides on-demand access to DGX infrastructure
            through cloud partners (AWS, Azure, GCP, Oracle). This is ideal for
            organizations that need DGX performance without capital expenditure.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Custom AI Accelerators (ASICs)">
        <p>
          Beyond GPUs, custom AI accelerators (ASICs) offer workload-specific
          optimization for hyperscale inference. Companies like Google (TPU),
          Amazon (Trainium/Inferentia), and Microsoft (Maia) build custom
          silicon for their specific AI workloads.
        </p>

        <SubSection title="ASIC vs GPU Trade-offs">
          <ComparisonDiagram
            title="Custom ASIC vs General-Purpose GPU"
            description="Compare the trade-offs between custom silicon and GPUs."
            options={[
              {
                id: 'gpu',
                label: 'GPU',
                description: 'General-purpose AI accelerator',
                color: 'blue',
              },
              {
                id: 'asic',
                label: 'Custom ASIC',
                description: 'Workload-optimized silicon',
                color: 'rose',
              },
            ]}
            items={[
              {
                feature: 'Flexibility',
                values: {
                  gpu: 'High (any workload)',
                  asic: 'Low (specific workloads)',
                },
              },
              {
                feature: 'Power Efficiency',
                values: {
                  gpu: 'Baseline',
                  asic: '2-3× better',
                },
              },
              {
                feature: 'TCO at Scale',
                values: {
                  gpu: 'Higher',
                  asic: '40-60% lower',
                },
              },
              {
                feature: 'Time to Deploy',
                values: {
                  gpu: 'Immediate',
                  asic: '18-24 months',
                },
              },
              {
                feature: 'Software Ecosystem',
                values: {
                  gpu: 'Mature (CUDA)',
                  asic: 'Custom/limited',
                },
              },
              {
                feature: 'Best For',
                values: {
                  gpu: 'Training, diverse inference',
                  asic: 'High-volume inference',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="Broadcom 3.5D XDSiP Platform">
          <p>
            Broadcom's 3.5D XDSiP (eXtreme Dimension System in Package) platform
            enables hyperscalers to build custom AI XPUs with advanced packaging
            technology. This multi-dimensional stacked die approach maximizes
            compute density and memory bandwidth.
          </p>

          <ComparisonTable
            headers={['Component', 'Technology', 'Benefit']}
            rows={[
              [
                'Compute Chiplets',
                'Custom AI engines',
                'Workload-specific optimization',
              ],
              ['HBM Integration', 'HBM3/HBM3e stacks', 'TB/s memory bandwidth'],
              ['Silicon Interposer', '2.5D CoWoS', 'High-density interconnect'],
              ['I/O Chiplets', 'PCIe Gen 6, Ethernet', 'Flexible connectivity'],
              [
                'Advanced Package',
                'Large body substrate',
                'Thermal management',
              ],
            ]}
          />

          <InfoBox type="tip" title="Who Uses Custom XPUs?">
            Major hyperscalers partner with Broadcom to build custom AI
            accelerators optimized for their inference workloads. These chips
            achieve better performance per watt than general-purpose GPUs for
            specific use cases. See the{' '}
            <a
              href="/kb/broadcom-infrastructure"
              className="text-blue-400 hover:text-blue-300"
            >
              Broadcom AI Infrastructure
            </a>{' '}
            section for details.
          </InfoBox>
        </SubSection>

        <SubSection title="When to Consider Custom Silicon">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Scale:</strong> Running
              millions of inference requests per day
            </li>
            <li>
              <strong className="text-slate-200">Workload stability:</strong>{' '}
              Model architecture unlikely to change significantly
            </li>
            <li>
              <strong className="text-slate-200">Cost sensitivity:</strong>{' '}
              Compute costs are a significant portion of operating expenses
            </li>
            <li>
              <strong className="text-slate-200">Power constraints:</strong>{' '}
              Data center power or cooling limitations
            </li>
            <li>
              <strong className="text-slate-200">Long-term commitment:</strong>{' '}
              Willing to invest 18-24 months in development
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="GPU Selection Guide">
        <SubSection title="Consumer GPUs">
          <ComparisonTable
            headers={['GPU', 'VRAM', 'FP16 TFLOPS', 'Price', 'Best For']}
            rows={[
              ['RTX 4090', '24 GB', '82.6', '$1,600', 'Best consumer option'],
              ['RTX 4080', '16 GB', '48.7', '$1,000', 'Good balance'],
              ['RTX 4070 Ti', '12 GB', '40.1', '$700', 'Budget development'],
              ['RTX 3090', '24 GB', '35.6', '$800 used', 'Value option'],
              ['RTX 3080', '10 GB', '29.8', '$400 used', 'Entry level'],
            ]}
          />

          <InfoBox type="tip" title="Consumer GPU Reality">
            RTX 4090 is the only consumer GPU worth considering for serious
            work. Its 24GB VRAM can run 7B models at FP16 or 13B models
            quantized. Anything smaller will severely limit your options.
          </InfoBox>
        </SubSection>

        <SubSection title="Datacenter GPUs">
          <ComparisonDiagram
            title="Datacenter GPU Comparison"
            description="Compare datacenter GPUs across performance and cost dimensions."
            options={[
              {
                id: 'h100',
                label: 'H100 80GB',
                description: 'Latest generation, highest performance',
                color: 'violet',
              },
              {
                id: 'a100',
                label: 'A100 80GB',
                description: 'Production workhorse, widely available',
                color: 'blue',
              },
              {
                id: 'l4',
                label: 'L4 24GB',
                description: 'Inference optimized, cost effective',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'VRAM',
                values: { h100: '80 GB', a100: '80 GB', l4: '24 GB' },
              },
              {
                feature: 'FP16 TFLOPS',
                values: { h100: '1,979', a100: '312', l4: '121' },
              },
              {
                feature: 'Cloud $/hr',
                values: { h100: '$3-4', a100: '$2-3', l4: '$0.4-0.8' },
              },
              {
                feature: 'Best For',
                values: {
                  h100: 'Training, large inference',
                  a100: 'Production standard',
                  l4: 'Inference optimized',
                },
              },
              {
                feature: 'Max Model Size',
                values: {
                  h100: '70B FP16',
                  a100: '70B FP16',
                  l4: '13B FP16',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="GPU Selection Decision Tree">
          <FlowDiagram
            title="Which GPU Do You Need?"
            description="Follow the decision flow based on your workload requirements."
            steps={[
              {
                id: 'workload',
                label: 'Identify Workload',
                description:
                  "First, determine if you're doing training, inference, or development.",
                icon: 'cpu',
                color: 'blue',
              },
              {
                id: 'scale',
                label: 'Assess Scale',
                description:
                  'How much throughput do you need? How large is your model?',
                icon: 'server',
                color: 'indigo',
              },
              {
                id: 'budget',
                label: 'Set Budget',
                description:
                  "What's your cost constraint? On-demand vs spot vs reserved?",
                icon: 'database',
                color: 'violet',
              },
              {
                id: 'select',
                label: 'Select GPU',
                description: 'Match requirements to available GPU options.',
                icon: 'ai',
                color: 'emerald',
              },
            ]}
            direction="horizontal"
            animated={true}
          />

          <DiagramBlock
            title="Detailed GPU Selection Flowchart"
            description="Follow the decision tree based on your requirements."
          >
            <pre className="text-xs">
              {`START: What's your workload?
│
├─► TRAINING (fine-tuning)
│   ├─► Large model (70B+)? → H100 80GB (multiple)
│   ├─► Medium model (7B-30B)? → A100 80GB
│   └─► Small model (<7B)? → A100 40GB or A10G
│
├─► INFERENCE (production)
│   ├─► Latency critical (<100ms)?
│   │   ├─► Large model? → H100 or Groq
│   │   └─► Small model? → A10G or L4
│   │
│   ├─► Throughput critical?
│   │   ├─► Large model? → A100 80GB + batching
│   │   └─► Small model? → Multiple L4/T4
│   │
│   └─► Cost critical?
│       ├─► Can use quantization? → T4 with INT8
│       └─► Need quality? → A10G spot instances
│
└─► DEVELOPMENT (local)
    ├─► Serious work? → RTX 4090
    ├─► Occasional? → RTX 4080
    └─► Just testing? → Any GPU + cloud for real work`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="CUDA & Software Stack">
        <p>
          The NVIDIA CUDA toolkit provides the foundation for GPU computing.
          Understanding the software stack helps you optimize performance and
          troubleshoot issues.
        </p>

        <SubSection title="CUDA Stack Components">
          <StackDiagram
            title="NVIDIA CUDA Software Stack"
            description="The complete software stack for GPU-accelerated AI workloads."
            layers={[
              {
                id: 'app',
                label: 'AI Frameworks',
                description:
                  'High-level frameworks for model development and inference.',
                items: ['PyTorch', 'TensorFlow', 'JAX', 'vLLM', 'TensorRT-LLM'],
                color: 'blue',
              },
              {
                id: 'libs',
                label: 'CUDA Libraries',
                description:
                  'Optimized libraries for deep learning operations.',
                items: ['cuDNN', 'cuBLAS', 'NCCL', 'TensorRT', 'CUTLASS'],
                color: 'indigo',
              },
              {
                id: 'runtime',
                label: 'CUDA Runtime',
                description: 'Core CUDA runtime and compiler infrastructure.',
                items: ['CUDA Toolkit', 'nvcc', 'CUDA Runtime API'],
                color: 'violet',
              },
              {
                id: 'driver',
                label: 'NVIDIA Driver',
                description: 'Low-level driver for GPU hardware access.',
                items: ['GPU Driver', 'NVML', 'nvidia-smi'],
                color: 'emerald',
              },
              {
                id: 'hardware',
                label: 'GPU Hardware',
                description: 'NVIDIA GPU with Tensor Cores.',
                items: ['H100', 'A100', 'L4', 'RTX Series'],
                color: 'amber',
              },
            ]}
            direction="down"
          />
        </SubSection>

        <SubSection title="Key Libraries">
          <ComparisonTable
            headers={['Library', 'Purpose', 'When to Use']}
            rows={[
              [
                'cuDNN',
                'Deep neural network primitives',
                'All deep learning workloads',
              ],
              [
                'TensorRT',
                'Inference optimization',
                'Production inference deployment',
              ],
              [
                'NCCL',
                'Multi-GPU communication',
                'Distributed training/inference',
              ],
              [
                'cuBLAS',
                'Linear algebra operations',
                'Matrix operations, embeddings',
              ],
              ['CUTLASS', 'Custom CUDA kernels', 'Advanced optimization'],
            ]}
          />
        </SubSection>

        <InfoBox type="tip" title="Version Compatibility">
          Always check CUDA version compatibility between your driver, toolkit,
          and frameworks. Use nvidia-smi to check driver version and nvcc
          --version for toolkit version. PyTorch and TensorFlow have specific
          CUDA version requirements.
        </InfoBox>
      </ContentSection>

      <ContentSection title="VRAM Planning">
        <p>
          VRAM (Video RAM) is the primary constraint for running LLMs.
          Understanding memory requirements prevents costly mistakes.
        </p>

        <MetricsDashboard
          title="VRAM Usage Breakdown"
          description="Understanding where GPU memory goes during inference."
          metrics={[
            {
              id: 'weights',
              label: 'Model Weights',
              value: 70,
              unit: '%',
              target: 100,
              trend: 'stable',
              trendValue: 'Primary',
              icon: 'server',
              color: 'blue',
              description: 'The actual model parameters stored in memory',
            },
            {
              id: 'kv',
              label: 'KV Cache',
              value: 20,
              unit: '%',
              target: 100,
              trend: 'up',
              trendValue: 'Grows with context',
              icon: 'activity',
              color: 'amber',
              description:
                'Key-value cache for attention, grows with sequence length',
            },
            {
              id: 'activations',
              label: 'Activations',
              value: 7,
              unit: '%',
              target: 100,
              trend: 'stable',
              trendValue: 'Batch dependent',
              icon: 'speed',
              color: 'emerald',
              description:
                'Intermediate computation results during forward pass',
            },
            {
              id: 'overhead',
              label: 'Overhead',
              value: 3,
              unit: '%',
              target: 100,
              trend: 'stable',
              trendValue: 'Fixed',
              icon: 'latency',
              color: 'rose',
              description: 'CUDA context, framework overhead, fragmentation',
            },
          ]}
          animated={false}
        />

        <SubSection title="VRAM Requirements Formula">
          <DiagramBlock
            title="Memory Calculation"
            description="How to estimate VRAM needs for a model."
          >
            <pre className="text-xs">
              {`VRAM Required = Model Weights + KV Cache + Activations + Overhead

Model Weights (approximate):
- FP32: params × 4 bytes
- FP16: params × 2 bytes
- INT8: params × 1 byte
- INT4: params × 0.5 bytes

Example: LLaMA 70B at FP16
- Weights: 70B × 2 = 140 GB
- KV Cache: ~10-20 GB (depends on context)
- Activations: ~5-10 GB
- Overhead: ~5 GB
- Total: ~160-175 GB (needs 2× A100 80GB)`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Model Size to VRAM Mapping">
          <ComparisonTable
            headers={[
              'Model Size',
              'FP16 VRAM',
              'INT8 VRAM',
              'INT4 VRAM',
              'Minimum GPU',
            ]}
            rows={[
              ['1B', '2 GB', '1 GB', '0.5 GB', 'Any'],
              ['7B', '14 GB', '7 GB', '4 GB', 'RTX 4080 / T4'],
              ['13B', '26 GB', '13 GB', '7 GB', 'RTX 4090 / A10G'],
              ['30B', '60 GB', '30 GB', '15 GB', 'A100 40GB'],
              ['70B', '140 GB', '70 GB', '35 GB', 'A100 80GB'],
              ['405B', '810 GB', '405 GB', '200 GB', '8× H100'],
            ]}
          />
        </SubSection>

        <InfoBox type="warning" title="KV Cache Grows with Context">
          Long context windows dramatically increase memory. A 70B model with
          128K context can need 50+ GB just for KV cache. Always test with your
          actual context lengths.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Multi-GPU Scaling">
        <SubSection title="Parallelism Strategies">
          <ComparisonTable
            headers={['Strategy', 'How It Works', 'Use Case', 'Complexity']}
            rows={[
              [
                'Data Parallel',
                'Same model on each GPU, split batches',
                'Training',
                'Low',
              ],
              [
                'Tensor Parallel',
                'Split layers across GPUs',
                'Large model inference',
                'Medium',
              ],
              [
                'Pipeline Parallel',
                'Different layers on different GPUs',
                'Very large models',
                'High',
              ],
              [
                'Expert Parallel',
                'MoE experts on different GPUs',
                'Mixture of Experts',
                'High',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Multi-GPU Architecture">
          <NetworkTopology
            title="Tensor Parallelism Example"
            description="Splitting a 70B model across 2 GPUs with NVLink interconnect."
            nodes={[
              {
                id: 'input',
                label: 'Input Tokens',
                description: 'Tokenized input sequence enters the system.',
                icon: 'users',
                x: 20,
                y: 120,
                color: 'blue',
              },
              {
                id: 'gpu0',
                label: 'GPU 0',
                description:
                  'First GPU holds half of each layer. ~70 GB VRAM used.',
                icon: 'cpu',
                x: 180,
                y: 60,
                color: 'emerald',
              },
              {
                id: 'gpu1',
                label: 'GPU 1',
                description:
                  'Second GPU holds other half of each layer. ~70 GB VRAM used.',
                icon: 'cpu',
                x: 180,
                y: 180,
                color: 'emerald',
              },
              {
                id: 'nvlink',
                label: 'NVLink',
                description:
                  'High-speed interconnect (900 GB/s) for tensor synchronization.',
                icon: 'fast',
                x: 320,
                y: 120,
                color: 'violet',
              },
              {
                id: 'output',
                label: 'Output Tokens',
                description: 'Generated tokens from the combined computation.',
                icon: 'ai',
                x: 460,
                y: 120,
                color: 'cyan',
              },
            ]}
            connections={[
              { from: 'input', to: 'gpu0', animated: true },
              { from: 'input', to: 'gpu1', animated: true },
              { from: 'gpu0', to: 'nvlink', label: 'Sync' },
              { from: 'gpu1', to: 'nvlink', label: 'Sync' },
              { from: 'nvlink', to: 'output' },
            ]}
            height={280}
          />
        </SubSection>

        <InfoBox type="critical" title="Interconnect Matters">
          Multi-GPU performance depends heavily on interconnect speed. NVLink
          (900 GB/s) is 10x faster than PCIe (64 GB/s). Without NVLink, tensor
          parallelism becomes a bottleneck.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Batching & Throughput">
        <SubSection title="Batching Strategies">
          <p>
            Batching multiple requests together dramatically improves GPU
            utilization and throughput, but adds latency.
          </p>

          <ComparisonTable
            headers={['Strategy', 'Latency', 'Throughput', 'Complexity']}
            rows={[
              ['No batching', 'Lowest', 'Lowest', 'Simple'],
              ['Static batching', 'Medium', 'Medium', 'Simple'],
              ['Dynamic batching', 'Medium', 'High', 'Medium'],
              ['Continuous batching', 'Low', 'Highest', 'Complex'],
            ]}
          />
        </SubSection>

        <SubSection title="Continuous Batching">
          <DiagramBlock
            title="Continuous Batching (vLLM)"
            description="Add new requests as others complete."
          >
            <pre className="text-xs">
              {`Traditional Batching:
Time →  [====Request 1====][====Request 2====]
        [====Request 3====][====Request 4====]
        Wait for batch     Wait for batch

Continuous Batching:
Time →  [====Request 1====]
        [==Request 2==][===Request 4===]
        [=====Request 3=====]
        No waiting - new requests join immediately

Result: 2-4x higher throughput with similar latency`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Local Workstation Setup">
        <SubSection title="Development Machine Specs">
          <ComparisonDiagram
            title="Workstation Configurations"
            description="Compare different development machine setups for AI work."
            options={[
              {
                id: 'minimum',
                label: 'Minimum',
                description: 'Entry-level for learning',
                color: 'amber',
              },
              {
                id: 'recommended',
                label: 'Recommended',
                description: 'Good for most development',
                color: 'blue',
              },
              {
                id: 'optimal',
                label: 'Optimal',
                description: 'Professional AI development',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: 'GPU',
                values: {
                  minimum: 'RTX 4070 Ti (12GB)',
                  recommended: 'RTX 4090 (24GB)',
                  optimal: '2× RTX 4090',
                },
              },
              {
                feature: 'CPU',
                values: {
                  minimum: '8-core',
                  recommended: '16-core',
                  optimal: '32-core',
                },
              },
              {
                feature: 'RAM',
                values: {
                  minimum: '32 GB',
                  recommended: '64 GB',
                  optimal: '128 GB',
                },
              },
              {
                feature: 'Storage',
                values: {
                  minimum: '1 TB NVMe',
                  recommended: '2 TB NVMe',
                  optimal: '4 TB NVMe',
                },
              },
              {
                feature: 'PSU',
                values: {
                  minimum: '750W',
                  recommended: '1000W',
                  optimal: '1600W',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="Software Stack">
          <StackDiagram
            title="AI Development Software Stack"
            description="Recommended software layers for local AI development."
            layers={[
              {
                id: 'app',
                label: 'Application Layer',
                description:
                  'Your AI application code, notebooks, and experiments.',
                items: ['Jupyter', 'VS Code', 'Your App'],
                color: 'blue',
              },
              {
                id: 'framework',
                label: 'ML Frameworks',
                description: 'Deep learning frameworks and inference engines.',
                items: ['PyTorch 2.1+', 'vLLM', 'TGI', 'llama.cpp'],
                color: 'indigo',
              },
              {
                id: 'runtime',
                label: 'Runtime',
                description: 'Python environment and package management.',
                items: ['Python 3.10/3.11', 'conda/venv', 'pip'],
                color: 'violet',
              },
              {
                id: 'cuda',
                label: 'CUDA Stack',
                description: 'NVIDIA GPU computing platform and libraries.',
                items: ['CUDA 12.1+', 'cuDNN', 'NCCL'],
                color: 'emerald',
              },
              {
                id: 'os',
                label: 'Operating System',
                description: 'Linux recommended for best CUDA support.',
                items: ['Ubuntu 22.04 LTS', 'NVIDIA Drivers'],
                color: 'amber',
              },
            ]}
            direction="down"
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Cloud GPU Options">
        <SubSection title="Major Cloud Providers">
          <ComparisonTable
            headers={[
              'Provider',
              'GPUs Available',
              'Spot Discount',
              'Best For',
            ]}
            rows={[
              ['AWS', 'A10G, A100, H100', '60-90%', 'Enterprise, ecosystem'],
              ['GCP', 'T4, A100, H100, TPU', '60-70%', 'TPU access, ML tools'],
              ['Azure', 'T4, A10, A100, H100', '50-80%', 'Enterprise, OpenAI'],
              ['Lambda Labs', 'A100, H100', 'N/A', 'Simple GPU cloud'],
              ['RunPod', 'Various', 'N/A', 'Flexible, cheap'],
              ['Vast.ai', 'Various', 'N/A', 'Cheapest spot'],
            ]}
          />
        </SubSection>

        <SubSection title="Cost Comparison (A100 80GB)">
          <ComparisonTable
            headers={[
              'Provider',
              'On-Demand',
              'Spot/Preemptible',
              'Reserved (1yr)',
            ]}
            rows={[
              ['AWS (p4d)', '$32/hr', '$10-15/hr', '$20/hr'],
              ['GCP (a2-ultragpu)', '$29/hr', '$9-12/hr', '$18/hr'],
              ['Azure (ND96)', '$27/hr', '$8-14/hr', '$17/hr'],
              ['Lambda Labs', '$1.99/hr', 'N/A', 'N/A'],
              ['RunPod', '$2.49/hr', '$1.49/hr', 'N/A'],
            ]}
          />
        </SubSection>

        <InfoBox type="tip" title="Cost Optimization Strategy">
          Use spot/preemptible instances for development and batch jobs. Reserve
          capacity for production inference. Consider GPU clouds (Lambda,
          RunPod) for 5-10x savings over hyperscalers.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Cost Optimization Strategies">
        <SubSection title="Reduce Compute Costs">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Quantization:</strong> INT8
              halves memory, INT4 quarters it
            </li>
            <li>
              <strong className="text-slate-200">Smaller models:</strong> 7B
              often sufficient for many tasks
            </li>
            <li>
              <strong className="text-slate-200">Batching:</strong> Higher
              utilization = lower cost per request
            </li>
            <li>
              <strong className="text-slate-200">Caching:</strong> Cache common
              responses
            </li>
            <li>
              <strong className="text-slate-200">Spot instances:</strong> 60-90%
              savings for interruptible work
            </li>
            <li>
              <strong className="text-slate-200">Right-sizing:</strong> Don't
              over-provision GPU memory
            </li>
            <li>
              <strong className="text-slate-200">Auto-scaling:</strong> Scale to
              zero when idle
            </li>
          </ul>
        </SubSection>

        <SubSection title="Cost Monitoring">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Track cost per request:
              </strong>{' '}
              GPU time × hourly rate
            </li>
            <li>
              <strong className="text-slate-200">Monitor utilization:</strong>{' '}
              Target &gt;70% GPU utilization
            </li>
            <li>
              <strong className="text-slate-200">Set budgets:</strong> Alerts
              before overspending
            </li>
            <li>
              <strong className="text-slate-200">Compare providers:</strong>{' '}
              Prices change frequently
            </li>
          </ul>
        </SubSection>

        <FlowDiagram
          title="Cost Optimization Decision Flow"
          description="Systematic approach to reducing compute costs."
          steps={[
            {
              id: 'assess',
              label: 'Assess Current Cost',
              description:
                'Measure your current cost per request and GPU utilization.',
              icon: 'search',
              color: 'blue',
            },
            {
              id: 'model',
              label: 'Optimize Model',
              description: 'Try smaller models, quantization, or distillation.',
              icon: 'ai',
              color: 'indigo',
            },
            {
              id: 'infra',
              label: 'Optimize Infrastructure',
              description: 'Implement batching, caching, and auto-scaling.',
              icon: 'server',
              color: 'violet',
            },
            {
              id: 'pricing',
              label: 'Optimize Pricing',
              description:
                'Use spot instances, reserved capacity, or alternative providers.',
              icon: 'database',
              color: 'emerald',
            },
          ]}
          direction="horizontal"
          animated={true}
        />
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Storage →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about storage layers for AI: object storage, model artifacts,
          data versioning, and hot/cold storage strategies.
        </p>
        <a
          href="/kb/storage"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Storage →
        </a>
      </div>
    </Layout>
  )
}
