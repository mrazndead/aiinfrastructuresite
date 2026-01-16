import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'
import { NetworkTopology, PipelineDiagram, FlowDiagram } from '@/components/kb'

export const Route = createFileRoute('/_public/kb/orchestration')({
  component: OrchestrationPage,
})

function OrchestrationPage() {
  return (
    <Layout
      title="Orchestration & Deployment"
      description="Docker, Kubernetes, Ray, and model serving frameworks for production deployment."
      breadcrumb="Orchestration"
    >
      <ContentSection title="Containerization">
        <p>
          Containers are the foundation of reproducible AI deployments. They
          package models, dependencies, and runtime into portable units.
        </p>

        <SubSection title="Docker for AI Workloads">
          <DiagramBlock
            title="AI Container Structure"
            description="Typical Dockerfile for LLM inference."
          >
            <pre className="text-xs">
              {`# Base image with CUDA support
FROM nvidia/cuda:12.1-runtime-ubuntu22.04

# Install Python and dependencies
RUN apt-get update && apt-get install -y python3.10 python3-pip
RUN pip install torch vllm transformers

# Copy model weights (or download at runtime)
COPY ./models /app/models

# Copy application code
COPY ./src /app/src

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s \\
  CMD curl -f http://localhost:8000/health || exit 1

# Run inference server
CMD ["python", "-m", "vllm.entrypoints.openai.api_server", \\
     "--model", "/app/models/llama-7b", \\
     "--port", "8000"]`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <SubSection title="Container Best Practices">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Multi-stage builds:</strong>{' '}
              Separate build and runtime for smaller images
            </li>
            <li>
              <strong className="text-slate-200">Layer caching:</strong> Put
              rarely-changing layers first
            </li>
            <li>
              <strong className="text-slate-200">Model mounting:</strong> Mount
              models as volumes, don't bake into image
            </li>
            <li>
              <strong className="text-slate-200">GPU passthrough:</strong> Use
              nvidia-docker or --gpus flag
            </li>
            <li>
              <strong className="text-slate-200">Health checks:</strong> Include
              inference health checks, not just HTTP
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Kubernetes for AI">
        <SubSection title="K8s Components for AI">
          <ComparisonTable
            headers={['Component', 'Purpose', 'AI-Specific Considerations']}
            rows={[
              ['Deployment', 'Manage replicas', 'GPU resource requests'],
              ['Service', 'Load balancing', 'Session affinity for stateful'],
              ['HPA', 'Auto-scaling', 'Custom metrics (queue depth)'],
              ['PVC', 'Persistent storage', 'Model and data volumes'],
              ['ConfigMap', 'Configuration', 'Model configs, prompts'],
              ['Secret', 'Credentials', 'API keys, model access'],
            ]}
          />
        </SubSection>

        <SubSection title="GPU Scheduling">
          <NetworkTopology
            title="Kubernetes GPU Cluster"
            description="Interactive view of a Kubernetes cluster with GPU nodes. Hover over components to learn more."
            height={320}
            nodes={[
              {
                id: 'lb',
                label: 'Load Balancer',
                description:
                  'Distributes incoming requests across API pods. Handles SSL termination and health checks.',
                icon: 'globe',
                x: 200,
                y: 20,
                color: 'cyan',
              },
              {
                id: 'api1',
                label: 'API Pod 1',
                description:
                  'Handles incoming inference requests, validates input, and routes to GPU workers.',
                icon: 'server',
                x: 80,
                y: 100,
                color: 'blue',
              },
              {
                id: 'api2',
                label: 'API Pod 2',
                description:
                  'Replica of API Pod for high availability and load distribution.',
                icon: 'server',
                x: 200,
                y: 100,
                color: 'blue',
              },
              {
                id: 'api3',
                label: 'API Pod 3',
                description:
                  'Additional replica that can be scaled based on traffic.',
                icon: 'server',
                x: 320,
                y: 100,
                color: 'blue',
              },
              {
                id: 'gpu1',
                label: 'GPU Node',
                description:
                  'NVIDIA A100 GPU running vLLM inference server. Handles actual model inference.',
                icon: 'cpu',
                x: 120,
                y: 200,
                color: 'amber',
              },
              {
                id: 'gpu2',
                label: 'GPU Node',
                description:
                  'Second GPU node for parallel inference. Auto-scales based on queue depth.',
                icon: 'cpu',
                x: 280,
                y: 200,
                color: 'amber',
              },
              {
                id: 'storage',
                label: 'Model PVC',
                description:
                  'Persistent Volume Claim storing model weights. Shared across GPU nodes.',
                icon: 'storage',
                x: 200,
                y: 280,
                color: 'emerald',
              },
            ]}
            connections={[
              { from: 'lb', to: 'api1', label: 'HTTP' },
              { from: 'lb', to: 'api2', label: 'HTTP' },
              { from: 'lb', to: 'api3', label: 'HTTP' },
              { from: 'api1', to: 'gpu1', animated: true },
              { from: 'api2', to: 'gpu1' },
              { from: 'api2', to: 'gpu2', animated: true },
              { from: 'api3', to: 'gpu2' },
              { from: 'gpu1', to: 'storage', label: 'NFS' },
              { from: 'gpu2', to: 'storage', label: 'NFS' },
            ]}
          />

          <InfoBox type="warning" title="GPU Scheduling Challenges">
            GPUs can't be shared like CPUs. One pod = one GPU (unless using MIG
            or time-slicing). Plan capacity carefully — idle GPUs are expensive,
            but under-provisioning causes queuing.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Model Serving Frameworks">
        <SubSection title="Framework Comparison">
          <ComparisonTable
            headers={['Framework', 'Strengths', 'Best For', 'Complexity']}
            rows={[
              [
                'vLLM',
                'Continuous batching, PagedAttention',
                'LLM inference',
                'Low',
              ],
              ['TGI', 'HuggingFace integration, streaming', 'HF models', 'Low'],
              [
                'Triton',
                'Multi-model, multi-framework',
                'Enterprise, mixed',
                'High',
              ],
              ['TensorRT-LLM', 'NVIDIA optimization', 'Maximum perf', 'High'],
              ['Ollama', 'Simple local deployment', 'Development', 'Very low'],
              [
                'llama.cpp',
                'CPU inference, quantization',
                'Edge, CPU-only',
                'Medium',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="vLLM Architecture">
          <FlowDiagram
            title="vLLM Serving Pipeline"
            description="High-performance LLM inference with PagedAttention. Click each stage to learn more."
            steps={[
              {
                id: 'queue',
                label: 'Request Queue',
                description:
                  'Incoming requests are queued and prioritized. Supports multiple concurrent requests waiting for processing.',
                icon: 'users',
                color: 'blue',
              },
              {
                id: 'batching',
                label: 'Continuous Batching',
                description:
                  'Dynamically adds new requests to running batch and removes completed ones immediately. No waiting for batch completion.',
                icon: 'fast',
                color: 'indigo',
              },
              {
                id: 'paged',
                label: 'PagedAttention',
                description:
                  'KV cache stored in non-contiguous memory blocks. Memory allocated on-demand with near-zero waste.',
                icon: 'storage',
                color: 'violet',
              },
              {
                id: 'gpu',
                label: 'GPU Execution',
                description:
                  'Dynamic batch size (1-256) based on available memory. Achieves 2-4x throughput vs naive batching.',
                icon: 'cpu',
                color: 'amber',
              },
              {
                id: 'stream',
                label: 'Streaming Output',
                description:
                  "Tokens streamed back to clients as they're generated. Low time-to-first-token latency.",
                icon: 'chat',
                color: 'emerald',
              },
            ]}
            direction="horizontal"
            animated={true}
          />
        </SubSection>

        <SubSection title="Triton Inference Server">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Multi-model:</strong> Serve
              multiple models on same GPU
            </li>
            <li>
              <strong className="text-slate-200">Multi-framework:</strong>{' '}
              PyTorch, TensorFlow, ONNX, TensorRT
            </li>
            <li>
              <strong className="text-slate-200">Dynamic batching:</strong>{' '}
              Automatic request batching
            </li>
            <li>
              <strong className="text-slate-200">Model ensemble:</strong> Chain
              models together
            </li>
            <li>
              <strong className="text-slate-200">Metrics:</strong> Built-in
              Prometheus metrics
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Ray for Distributed AI">
        <p>
          Ray is a distributed computing framework that simplifies scaling AI
          workloads across multiple machines and GPUs.
        </p>

        <SubSection title="Ray Components">
          <ComparisonTable
            headers={['Component', 'Purpose', 'Use Case']}
            rows={[
              ['Ray Core', 'Distributed execution', 'Custom distributed logic'],
              ['Ray Serve', 'Model serving', 'Production inference'],
              ['Ray Train', 'Distributed training', 'Fine-tuning at scale'],
              ['Ray Data', 'Data processing', 'ETL, preprocessing'],
              ['Ray Tune', 'Hyperparameter tuning', 'Model optimization'],
            ]}
          />
        </SubSection>

        <SubSection title="Ray Serve Example">
          <DiagramBlock
            title="Ray Serve Deployment"
            description="Scalable model serving with Ray."
          >
            <pre className="text-xs">
              {`from ray import serve
from vllm import LLM

@serve.deployment(
    ray_actor_options={"num_gpus": 1},
    autoscaling_config={
        "min_replicas": 1,
        "max_replicas": 10,
        "target_num_ongoing_requests_per_replica": 5,
    },
)
class LLMDeployment:
    def __init__(self):
        self.llm = LLM(model="meta-llama/Llama-2-7b-hf")
    
    async def __call__(self, request):
        prompt = request.query_params["prompt"]
        outputs = self.llm.generate([prompt])
        return outputs[0].outputs[0].text

# Deploy
serve.run(LLMDeployment.bind())

# Auto-scales based on request queue depth
# Handles GPU allocation automatically`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Serverless AI">
        <SubSection title="Serverless Options">
          <ComparisonTable
            headers={['Platform', 'GPU Support', 'Cold Start', 'Best For']}
            rows={[
              [
                'AWS Lambda',
                'No (Inferentia via Bedrock)',
                'Fast',
                'Simple inference',
              ],
              ['Modal', 'Yes (A100, H100)', '< 1s', 'GPU serverless'],
              ['Replicate', 'Yes', '< 5s', 'Model hosting'],
              ['Banana', 'Yes', '< 3s', 'Custom models'],
              ['RunPod Serverless', 'Yes', '< 5s', 'Flexible GPU'],
            ]}
          />
        </SubSection>

        <SubSection title="When to Use Serverless">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Variable traffic:</strong>{' '}
              Spiky or unpredictable load
            </li>
            <li>
              <strong className="text-slate-200">Cost optimization:</strong> Pay
              only for actual usage
            </li>
            <li>
              <strong className="text-slate-200">No ops capacity:</strong> Don't
              want to manage infrastructure
            </li>
            <li>
              <strong className="text-slate-200">Prototyping:</strong> Quick
              experiments without setup
            </li>
          </ul>

          <InfoBox type="warning" title="Cold Start Reality">
            GPU serverless cold starts can be 5-30 seconds for large models.
            Keep instances warm for latency-sensitive applications, which
            reduces cost savings.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="CI/CD for AI">
        <SubSection title="ML Pipeline Stages">
          <PipelineDiagram
            title="AI CI/CD Pipeline"
            description="Continuous integration and deployment for models. Watch the pipeline progress or click stages for details."
            stages={[
              {
                id: 'commit',
                label: 'Code Commit',
                description:
                  'Developer pushes code changes to the repository. Triggers the CI/CD pipeline automatically.',
                duration: '~1s',
                substeps: ['Git push', 'Webhook trigger'],
              },
              {
                id: 'build',
                label: 'Build Image',
                description:
                  'Docker image is built with model code, dependencies, and configuration. Uses layer caching for speed.',
                duration: '2-5 min',
                substeps: ['Docker build', 'Push to registry'],
              },
              {
                id: 'test',
                label: 'Test Model',
                description:
                  'Run unit tests, integration tests, and model evaluation against golden datasets.',
                duration: '5-15 min',
                substeps: ['Unit tests', 'Eval suite', 'Perf benchmarks'],
              },
              {
                id: 'stage',
                label: 'Stage Deploy',
                description:
                  'Deploy to staging environment for shadow testing and validation before production.',
                duration: '2-3 min',
                substeps: ['Deploy to staging', 'Health checks'],
              },
              {
                id: 'evaluate',
                label: 'Shadow Eval',
                description:
                  'Run shadow traffic against new model version. Compare metrics with production baseline.',
                duration: '1-24 hrs',
                substeps: ['Shadow traffic', 'Metrics comparison'],
              },
              {
                id: 'canary',
                label: 'Canary (10%)',
                description:
                  'Route 10% of production traffic to new version. Monitor for errors and quality degradation.',
                duration: '1-4 hrs',
                substeps: ['Traffic split', 'Monitor metrics'],
              },
              {
                id: 'prod',
                label: 'Production',
                description:
                  'Full production rollout. Continue monitoring and be ready for rollback if needed.',
                duration: 'Ongoing',
                substeps: ['100% traffic', 'Alerting active'],
              },
            ]}
            autoPlay={true}
            loop={true}
          />
        </SubSection>

        <SubSection title="Model Testing">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Unit tests:</strong> Test
              preprocessing, postprocessing logic
            </li>
            <li>
              <strong className="text-slate-200">Integration tests:</strong>{' '}
              Test full inference pipeline
            </li>
            <li>
              <strong className="text-slate-200">Evaluation tests:</strong> Run
              against golden dataset
            </li>
            <li>
              <strong className="text-slate-200">Performance tests:</strong>{' '}
              Latency and throughput benchmarks
            </li>
            <li>
              <strong className="text-slate-200">Regression tests:</strong>{' '}
              Compare against previous version
            </li>
          </ul>
        </SubSection>

        <SubSection title="Canary Deployments">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Traffic splitting:</strong>{' '}
              Route 5-10% to new version
            </li>
            <li>
              <strong className="text-slate-200">Metrics comparison:</strong>{' '}
              Compare latency, errors, quality
            </li>
            <li>
              <strong className="text-slate-200">Automatic rollback:</strong>{' '}
              Revert if metrics degrade
            </li>
            <li>
              <strong className="text-slate-200">Gradual rollout:</strong>{' '}
              Increase traffic if healthy
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Security →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn about data isolation, PII handling, access control, and
          compliance for enterprise AI systems.
        </p>
        <a
          href="/kb/security"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Security →
        </a>
      </div>
    </Layout>
  )
}
