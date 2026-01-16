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
  '/_public/blog/kubernetes-gpu-orchestration-best-practices',
)({
  component: BlogPost,
  head: () => ({
    meta: [
      {
        title: 'Kubernetes for AI: GPU Orchestration Best Practices',
      },
      {
        name: 'description',
        content:
          'Master GPU scheduling, resource management, and auto-scaling for AI workloads on Kubernetes. Complete guide to running ML infrastructure on K8s.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl(
          '/blog/kubernetes-gpu-orchestration-best-practices',
        ),
      },
    ],
  }),
})

function BlogPost() {
  return (
    <Layout
      title="Kubernetes for AI: GPU Orchestration Best Practices"
      description="Master GPU scheduling, resource management, and auto-scaling for AI workloads on Kubernetes."
      breadcrumb="Blog"
    >
      <div className="mb-8 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>January 5, 2025</span>
          <span>•</span>
          <span>20 min read</span>
          <span>•</span>
          <span>AI Infrastructure Team</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {['Kubernetes', 'GPU', 'Orchestration'].map((tag) => (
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
          Kubernetes has become the de facto standard for orchestrating
          containerized workloads, and AI/ML is no exception. However, GPU
          workloads have unique requirements that demand specialized
          configuration and best practices.
        </p>
        <p>
          This guide covers everything you need to know about running AI
          workloads on Kubernetes—from basic GPU scheduling to advanced patterns
          like MIG partitioning, multi-GPU training, and cost-optimized
          auto-scaling.
        </p>
      </ContentSection>

      <ContentSection title="GPU Support in Kubernetes">
        <SubSection title="How Kubernetes Sees GPUs">
          <p>
            Kubernetes treats GPUs as extended resources that can be requested
            by pods. The NVIDIA device plugin exposes GPUs to the Kubernetes
            scheduler.
          </p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Pod requesting GPU resources
apiVersion: v1
kind: Pod
metadata:
  name: gpu-pod
spec:
  containers:
  - name: cuda-container
    image: nvidia/cuda:12.0-base
    resources:
      limits:
        nvidia.com/gpu: 1  # Request 1 GPU`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="NVIDIA Device Plugin">
          <p>
            The NVIDIA device plugin is essential for GPU support in Kubernetes.
            It discovers GPUs on nodes and exposes them as schedulable
            resources.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Discovery:</strong>{' '}
              Automatically detects NVIDIA GPUs on nodes
            </li>
            <li>
              <strong className="text-slate-200">Health monitoring:</strong>{' '}
              Marks unhealthy GPUs as unavailable
            </li>
            <li>
              <strong className="text-slate-200">Resource allocation:</strong>{' '}
              Manages GPU assignment to containers
            </li>
            <li>
              <strong className="text-slate-200">MIG support:</strong> Exposes
              MIG instances as separate resources
            </li>
          </ul>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Deploy NVIDIA device plugin
kubectl create -f https://raw.githubusercontent.com/NVIDIA/k8s-device-plugin/v0.14.0/nvidia-device-plugin.yml`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="GPU Operator">
          <p>
            For production deployments, the NVIDIA GPU Operator automates the
            management of all NVIDIA software components needed for GPU
            workloads.
          </p>
          <ComparisonTable
            headers={['Component', 'Purpose']}
            rows={[
              ['Device Plugin', 'Exposes GPUs to Kubernetes'],
              ['Driver Container', 'NVIDIA drivers in containers'],
              ['Container Toolkit', 'GPU support in containers'],
              ['DCGM Exporter', 'GPU metrics for monitoring'],
              ['MIG Manager', 'MIG partition management'],
              ['GPU Feature Discovery', 'Node labeling for scheduling'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="GPU Scheduling Strategies">
        <SubSection title="Basic GPU Scheduling">
          <p>
            By default, Kubernetes schedules GPU pods to any node with available
            GPUs. For production, you need more control.
          </p>
          <ComparisonTable
            headers={['Strategy', 'Use Case', 'Implementation']}
            rows={[
              [
                'Node selectors',
                'Target specific GPU types',
                'nodeSelector in pod spec',
              ],
              ['Node affinity', 'Flexible GPU targeting', 'affinity rules'],
              ['Taints/tolerations', 'Dedicated GPU nodes', 'Taint GPU nodes'],
              ['Topology awareness', 'Multi-GPU locality', 'Topology manager'],
            ]}
          />
        </SubSection>

        <SubSection title="GPU Type Selection">
          <p>Use node labels to schedule pods to specific GPU types:</p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Schedule to H100 nodes only
apiVersion: v1
kind: Pod
metadata:
  name: training-pod
spec:
  nodeSelector:
    nvidia.com/gpu.product: NVIDIA-H100-80GB-HBM3
  containers:
  - name: trainer
    image: my-training-image
    resources:
      limits:
        nvidia.com/gpu: 8`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Topology-Aware Scheduling">
          <p>
            For multi-GPU workloads, topology awareness ensures GPUs are
            allocated with optimal interconnect (NVLink).
          </p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# kubelet configuration for topology manager
apiVersion: kubelet.config.k8s.io/v1beta1
kind: KubeletConfiguration
topologyManagerPolicy: single-numa-node
topologyManagerScope: pod`}
            </pre>
          </div>
          <InfoBox type="tip" title="NVLink Awareness">
            Enable topology manager with "single-numa-node" policy to ensure
            multi-GPU pods get GPUs connected via NVLink rather than PCIe.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Multi-Instance GPU (MIG)">
        <SubSection title="What is MIG?">
          <p>
            MIG allows a single GPU to be partitioned into multiple isolated
            instances, each with dedicated compute, memory, and cache resources.
            Available on A100 and H100 GPUs.
          </p>
          <ComparisonTable
            headers={['MIG Profile', 'Memory', 'Compute', 'Use Case']}
            rows={[
              ['1g.5gb', '5 GB', '1/7 SM', 'Small inference'],
              ['2g.10gb', '10 GB', '2/7 SM', 'Medium inference'],
              ['3g.20gb', '20 GB', '3/7 SM', 'Larger models'],
              ['4g.40gb', '40 GB', '4/7 SM', 'Fine-tuning'],
              ['7g.80gb', '80 GB', '7/7 SM', 'Full GPU (no MIG)'],
            ]}
          />
        </SubSection>

        <SubSection title="MIG in Kubernetes">
          <p>
            The NVIDIA device plugin can expose MIG instances as separate
            resources:
          </p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Request a specific MIG profile
apiVersion: v1
kind: Pod
metadata:
  name: inference-pod
spec:
  containers:
  - name: inference
    image: my-inference-image
    resources:
      limits:
        nvidia.com/mig-3g.20gb: 1`}
            </pre>
          </div>
          <InfoBox type="info" title="MIG Benefits">
            MIG enables multi-tenant GPU sharing with hardware isolation.
            Perfect for inference workloads where full GPU is overkill.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Resource Management">
        <SubSection title="Resource Quotas">
          <p>Use ResourceQuotas to limit GPU usage per namespace:</p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`apiVersion: v1
kind: ResourceQuota
metadata:
  name: gpu-quota
  namespace: ml-team
spec:
  hard:
    requests.nvidia.com/gpu: "8"
    limits.nvidia.com/gpu: "8"`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Priority and Preemption">
          <p>
            Configure priority classes to ensure critical workloads get GPU
            access:
          </p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# High priority for production inference
apiVersion: scheduling.k8s.io/v1
kind: PriorityClass
metadata:
  name: production-inference
value: 1000000
globalDefault: false
preemptionPolicy: PreemptLowerPriority
description: "Production inference workloads"

---
# Lower priority for training jobs
apiVersion: scheduling.k8s.io/v1
kind: PriorityClass
metadata:
  name: training-batch
value: 100000
preemptionPolicy: PreemptLowerPriority
description: "Batch training jobs"`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="GPU Time-Slicing">
          <p>
            For development environments, time-slicing allows multiple pods to
            share a GPU (with performance tradeoffs):
          </p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# ConfigMap for time-slicing
apiVersion: v1
kind: ConfigMap
metadata:
  name: time-slicing-config
data:
  any: |-
    version: v1
    sharing:
      timeSlicing:
        resources:
        - name: nvidia.com/gpu
          replicas: 4  # 4 pods can share each GPU`}
            </pre>
          </div>
          <InfoBox type="warning" title="Time-Slicing Limitations">
            Time-slicing provides no memory isolation. All pods share GPU
            memory, risking OOM errors. Use only for development, not
            production.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Auto-Scaling for GPU Workloads">
        <SubSection title="Horizontal Pod Autoscaler">
          <p>Scale inference deployments based on custom metrics:</p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: inference-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: llm-inference
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Pods
    pods:
      metric:
        name: gpu_utilization
      target:
        type: AverageValue
        averageValue: "70"`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="Cluster Autoscaler">
          <p>Configure cluster autoscaler for GPU node pools:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Separate node pools:</strong>{' '}
              Create dedicated pools for different GPU types
            </li>
            <li>
              <strong className="text-slate-200">Scale-down delay:</strong>{' '}
              Increase for GPU nodes (expensive to provision)
            </li>
            <li>
              <strong className="text-slate-200">Priority expander:</strong>{' '}
              Prefer cheaper GPU types when possible
            </li>
          </ul>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`# Cluster autoscaler configuration
apiVersion: v1
kind: ConfigMap
metadata:
  name: cluster-autoscaler-priority-expander
data:
  priorities: |-
    10:
      - .*l4-pool.*
    20:
      - .*a100-pool.*
    30:
      - .*h100-pool.*`}
            </pre>
          </div>
        </SubSection>

        <SubSection title="KEDA for Event-Driven Scaling">
          <p>Use KEDA for scaling based on queue depth or custom metrics:</p>
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: inference-scaler
spec:
  scaleTargetRef:
    name: llm-inference
  minReplicaCount: 1
  maxReplicaCount: 20
  triggers:
  - type: prometheus
    metadata:
      serverAddress: http://prometheus:9090
      metricName: inference_queue_depth
      threshold: "100"
      query: sum(inference_pending_requests)`}
            </pre>
          </div>
        </SubSection>
      </ContentSection>

      <ContentSection title="Model Serving on Kubernetes">
        <SubSection title="Serving Frameworks">
          <ComparisonTable
            headers={['Framework', 'Best For', 'GPU Support']}
            rows={[
              ['vLLM', 'LLM inference', 'Excellent, continuous batching'],
              ['Triton', 'Multi-framework', 'Excellent, dynamic batching'],
              ['TGI', 'HuggingFace models', 'Good, optimized for transformers'],
              ['KServe', 'Standardized serving', 'Good, framework agnostic'],
              ['Seldon', 'ML pipelines', 'Good, enterprise features'],
            ]}
          />
        </SubSection>

        <SubSection title="vLLM Deployment Example">
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`apiVersion: apps/v1
kind: Deployment
metadata:
  name: vllm-llama
spec:
  replicas: 2
  selector:
    matchLabels:
      app: vllm-llama
  template:
    metadata:
      labels:
        app: vllm-llama
    spec:
      containers:
      - name: vllm
        image: vllm/vllm-openai:latest
        args:
        - --model=meta-llama/Llama-2-7b-chat-hf
        - --tensor-parallel-size=1
        - --gpu-memory-utilization=0.9
        ports:
        - containerPort: 8000
        resources:
          limits:
            nvidia.com/gpu: 1
        volumeMounts:
        - name: model-cache
          mountPath: /root/.cache/huggingface
      volumes:
      - name: model-cache
        persistentVolumeClaim:
          claimName: model-cache-pvc`}
            </pre>
          </div>
        </SubSection>
      </ContentSection>

      <ContentSection title="Distributed Training">
        <SubSection title="Training Operators">
          <p>Use Kubernetes operators for distributed training:</p>
          <ComparisonTable
            headers={['Operator', 'Framework', 'Features']}
            rows={[
              ['PyTorchJob', 'PyTorch', 'DDP, FSDP support'],
              ['TFJob', 'TensorFlow', 'Parameter server, mirrored'],
              ['MPIJob', 'Horovod/MPI', 'Ring-allreduce'],
              ['PaddleJob', 'PaddlePaddle', 'Collective training'],
            ]}
          />
        </SubSection>

        <SubSection title="PyTorchJob Example">
          <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm mt-4">
            <pre className="text-slate-300">
              {`apiVersion: kubeflow.org/v1
kind: PyTorchJob
metadata:
  name: llm-training
spec:
  pytorchReplicaSpecs:
    Master:
      replicas: 1
      template:
        spec:
          containers:
          - name: pytorch
            image: my-training-image
            resources:
              limits:
                nvidia.com/gpu: 8
            env:
            - name: NCCL_DEBUG
              value: "INFO"
    Worker:
      replicas: 3
      template:
        spec:
          containers:
          - name: pytorch
            image: my-training-image
            resources:
              limits:
                nvidia.com/gpu: 8`}
            </pre>
          </div>
        </SubSection>
      </ContentSection>

      <ContentSection title="Monitoring and Observability">
        <SubSection title="GPU Metrics">
          <p>
            DCGM Exporter provides comprehensive GPU metrics for Prometheus:
          </p>
          <ComparisonTable
            headers={['Metric', 'Description', 'Alert Threshold']}
            rows={[
              [
                'DCGM_FI_DEV_GPU_UTIL',
                'GPU utilization %',
                '< 50% (underutilized)',
              ],
              [
                'DCGM_FI_DEV_MEM_COPY_UTIL',
                'Memory bandwidth %',
                '< 30% (bottleneck)',
              ],
              ['DCGM_FI_DEV_GPU_TEMP', 'GPU temperature', '> 80°C'],
              ['DCGM_FI_DEV_POWER_USAGE', 'Power consumption', '> TDP'],
              ['DCGM_FI_DEV_FB_USED', 'Memory used', '> 90%'],
            ]}
          />
        </SubSection>

        <SubSection title="Grafana Dashboard">
          <p>Key panels for GPU monitoring dashboard:</p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>GPU utilization by node and pod</li>
            <li>Memory usage and allocation</li>
            <li>Temperature and power consumption</li>
            <li>Inference latency percentiles</li>
            <li>Throughput (tokens/sec, requests/sec)</li>
            <li>Queue depth and wait times</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Best Practices Summary">
        <ul className="list-disc list-inside space-y-3 text-slate-400">
          <li>
            <strong className="text-slate-200">Use GPU Operator:</strong>{' '}
            Automates driver and plugin management
          </li>
          <li>
            <strong className="text-slate-200">Enable topology manager:</strong>{' '}
            Ensures NVLink connectivity for multi-GPU pods
          </li>
          <li>
            <strong className="text-slate-200">
              Implement MIG for inference:
            </strong>{' '}
            Better utilization for smaller models
          </li>
          <li>
            <strong className="text-slate-200">Use priority classes:</strong>{' '}
            Production inference {'>'} batch training
          </li>
          <li>
            <strong className="text-slate-200">
              Configure resource quotas:
            </strong>{' '}
            Prevent GPU hoarding by teams
          </li>
          <li>
            <strong className="text-slate-200">Monitor GPU metrics:</strong>{' '}
            DCGM Exporter + Prometheus + Grafana
          </li>
          <li>
            <strong className="text-slate-200">Use training operators:</strong>{' '}
            PyTorchJob, TFJob for distributed training
          </li>
          <li>
            <strong className="text-slate-200">Implement auto-scaling:</strong>{' '}
            HPA for pods, cluster autoscaler for nodes
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Conclusion">
        <p>
          Kubernetes provides a powerful platform for orchestrating GPU
          workloads, but requires careful configuration to achieve optimal
          performance and cost efficiency. By following these best
          practices—from proper device plugin setup to topology-aware scheduling
          and comprehensive monitoring—you can build a robust AI infrastructure
          on Kubernetes.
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
              href="/blog/gpu-selection-guide-h100-vs-a100"
              className="text-blue-400 hover:text-blue-300"
            >
              GPU Selection Guide: H100 vs A100 →
            </a>
          </li>
          <li>
            <a
              href="/blog/llm-serving-vllm-tgi-comparison"
              className="text-blue-400 hover:text-blue-300"
            >
              LLM Serving Frameworks Comparison →
            </a>
          </li>
          <li>
            <a
              href="/kb/orchestration"
              className="text-blue-400 hover:text-blue-300"
            >
              Orchestration Deep Dive →
            </a>
          </li>
        </ul>
      </div>
    </Layout>
  )
}
