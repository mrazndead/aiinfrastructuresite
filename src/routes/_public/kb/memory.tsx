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
  TimelineDiagram,
  StackDiagram,
  DataFlowDiagram,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/memory')({
  component: MemoryPage,
})

function MemoryPage() {
  return (
    <Layout
      title="Memory Systems"
      description="Beyond RAG: conversation memory, episodic recall, and user-specific context management."
      breadcrumb="Memory Systems"
    >
      <ContentSection title="Types of AI Memory">
        <p>
          Memory in AI systems goes beyond simple RAG. Different memory types
          serve different purposes, from maintaining conversation context to
          learning user preferences over time.
        </p>

        <DataFlowDiagram
          title="Memory Architecture Overview"
          description="How different memory types interact in a complete AI system. Hover over components to learn more."
          nodes={[
            {
              id: 'user',
              label: 'User Input',
              description:
                "The user's current message or query entering the system.",
              icon: 'users',
              position: { x: 20, y: 140 },
              color: 'blue',
            },
            {
              id: 'orchestrator',
              label: 'Orchestrator',
              description:
                'Coordinates memory retrieval and context building for the LLM.',
              icon: 'cpu',
              position: { x: 150, y: 140 },
              color: 'indigo',
            },
            {
              id: 'working',
              label: 'Working Memory',
              description:
                'Current conversation context. Held in-memory for the active session.',
              icon: 'fast',
              position: { x: 300, y: 50 },
              color: 'cyan',
            },
            {
              id: 'episodic',
              label: 'Episodic Memory',
              description:
                'Past conversations and interactions. Stored in database for recall.',
              icon: 'database',
              position: { x: 300, y: 140 },
              color: 'violet',
            },
            {
              id: 'semantic',
              label: 'Semantic Memory',
              description:
                'Facts, preferences, and learned knowledge about the user.',
              icon: 'ai',
              position: { x: 300, y: 230 },
              color: 'emerald',
            },
            {
              id: 'context',
              label: 'Context Builder',
              description:
                'Assembles relevant memories into a coherent context for the LLM.',
              icon: 'server',
              position: { x: 450, y: 140 },
              color: 'amber',
            },
            {
              id: 'llm',
              label: 'LLM',
              description:
                'Generates response using the assembled context and user query.',
              icon: 'ai',
              position: { x: 580, y: 140 },
              color: 'blue',
            },
          ]}
          edges={[
            { from: 'user', to: 'orchestrator', animated: true },
            { from: 'orchestrator', to: 'working' },
            { from: 'orchestrator', to: 'episodic' },
            { from: 'orchestrator', to: 'semantic' },
            { from: 'working', to: 'context' },
            { from: 'episodic', to: 'context' },
            { from: 'semantic', to: 'context' },
            { from: 'context', to: 'llm', animated: true },
            { from: 'user', to: 'llm', label: 'Query' },
          ]}
          height={320}
        />

        <SubSection title="Memory Type Comparison">
          <ComparisonTable
            headers={['Type', 'Scope', 'Duration', 'Storage', 'Use Case']}
            rows={[
              [
                'Working',
                'Current conversation',
                'Session',
                'In-memory',
                'Chat context',
              ],
              [
                'Short-term',
                'Recent interactions',
                'Hours-days',
                'Cache (Redis)',
                'Session continuity',
              ],
              [
                'Episodic',
                'Past conversations',
                'Weeks-months',
                'Database',
                'Recall past discussions',
              ],
              [
                'Semantic',
                'Facts & preferences',
                'Permanent',
                'Vector DB',
                'User knowledge',
              ],
              [
                'Procedural',
                'Learned behaviors',
                'Permanent',
                'Config/DB',
                'Custom workflows',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Working Memory (Conversation Context)">
        <p>
          Working memory holds the current conversation. It's the simplest form
          of memory but has strict limits based on the model's context window.
        </p>

        <TimelineDiagram
          title="Conversation Context Window"
          description="How messages flow through the context window over time. Older messages get dropped or summarized."
          events={[
            {
              id: 'msg1',
              label: 'Message 1',
              description: 'First user message enters the context window.',
              duration: 'Turn 1',
              status: 'completed',
              details: ['User: Hello', 'Assistant: Hi there!'],
            },
            {
              id: 'msg2',
              label: 'Message 2',
              description: 'Second exchange added to context.',
              duration: 'Turn 2',
              status: 'completed',
              details: ["User: What's RAG?", 'Assistant: RAG is...'],
            },
            {
              id: 'msg3',
              label: 'Message 3',
              description: 'Third exchange, context growing.',
              duration: 'Turn 3',
              status: 'completed',
              details: [
                'User: How do I implement it?',
                "Assistant: Here's how...",
              ],
            },
            {
              id: 'summary',
              label: 'Summarize',
              description:
                'Context limit approaching. Older messages summarized to save space.',
              duration: 'Compress',
              status: 'warning',
              details: ['Summarize turns 1-2', 'Keep recent context'],
            },
            {
              id: 'msg4',
              label: 'Message 4',
              description: 'New message with summarized history.',
              duration: 'Turn 4',
              status: 'current',
              details: ['Summary + recent turns', 'User: What about vectors?'],
            },
          ]}
          orientation="horizontal"
          showDurations={true}
        />

        <SubSection title="Context Management Strategies">
          <ComparisonTable
            headers={['Strategy', 'Pros', 'Cons', 'Best For']}
            rows={[
              [
                'Sliding window',
                'Simple, predictable',
                'Loses old context',
                'Short conversations',
              ],
              [
                'Summarization',
                'Preserves key info',
                'Lossy, adds latency',
                'Long conversations',
              ],
              [
                'Selective',
                'Keeps important msgs',
                'Complex logic',
                'Mixed importance',
              ],
              [
                'Hierarchical',
                'Multi-level detail',
                'Complex to implement',
                'Enterprise apps',
              ],
            ]}
          />
        </SubSection>

        <InfoBox type="tip" title="Summarization Pattern">
          When conversation exceeds context limit, summarize older messages:
          "Previous discussion covered: [summary]". Use a smaller, faster model
          for summarization to reduce latency and cost.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Short-term Memory (Session State)">
        <p>
          Short-term memory persists across requests within a session but
          doesn't survive long periods of inactivity. Typically implemented with
          Redis or similar caches.
        </p>

        <NetworkTopology
          title="Session Memory Architecture"
          description="Redis-backed conversation state with TTL-based expiration. Hover to explore."
          nodes={[
            {
              id: 'app',
              label: 'Application',
              description: 'Your AI application handling user requests.',
              icon: 'server',
              x: 20,
              y: 100,
              color: 'blue',
            },
            {
              id: 'session',
              label: 'Session Manager',
              description:
                'Loads session on request, saves after each turn. Manages TTL.',
              icon: 'cpu',
              x: 170,
              y: 100,
              color: 'indigo',
            },
            {
              id: 'redis',
              label: 'Redis',
              description:
                'Fast in-memory store. Key: session:{user_id}:{session_id}. TTL: 24 hours.',
              icon: 'database',
              x: 320,
              y: 100,
              color: 'emerald',
            },
            {
              id: 'messages',
              label: 'Messages',
              description: 'Full conversation history for the session.',
              icon: 'storage',
              x: 470,
              y: 40,
              color: 'cyan',
            },
            {
              id: 'metadata',
              label: 'Metadata',
              description:
                'Session start time, message count, user preferences.',
              icon: 'storage',
              x: 470,
              y: 100,
              color: 'violet',
            },
            {
              id: 'entities',
              label: 'Entities',
              description:
                'Extracted names, dates, topics from the conversation.',
              icon: 'storage',
              x: 470,
              y: 160,
              color: 'amber',
            },
          ]}
          connections={[
            { from: 'app', to: 'session', animated: true },
            { from: 'session', to: 'redis', label: 'Get/Set' },
            { from: 'redis', to: 'messages' },
            { from: 'redis', to: 'metadata' },
            { from: 'redis', to: 'entities' },
          ]}
          height={240}
        />

        <SubSection title="Session Data Structure">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Messages:</strong> Full
              conversation history
            </li>
            <li>
              <strong className="text-slate-200">Summary:</strong> Compressed
              older context
            </li>
            <li>
              <strong className="text-slate-200">Entities:</strong> Extracted
              names, dates, topics
            </li>
            <li>
              <strong className="text-slate-200">Intent:</strong> Current user
              goal
            </li>
            <li>
              <strong className="text-slate-200">Metadata:</strong> Session
              start, message count, etc.
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Episodic Memory (Past Conversations)">
        <p>
          Episodic memory stores past conversations for later recall. Enables
          "remember when we discussed X last week?" functionality.
        </p>

        <FlowDiagram
          title="Episodic Memory Pipeline"
          description="How conversations are processed and stored for future recall."
          steps={[
            {
              id: 'end',
              label: 'Conversation Ends',
              description:
                'User session ends or times out, triggering memory processing.',
              icon: 'chat',
              color: 'blue',
            },
            {
              id: 'extract',
              label: 'Extract Topics',
              description:
                'Identify key topics, entities, and important information from the conversation.',
              icon: 'search',
              color: 'indigo',
            },
            {
              id: 'summarize',
              label: 'Generate Summary',
              description:
                'Create a concise summary of the conversation for efficient storage and retrieval.',
              icon: 'ai',
              color: 'violet',
            },
            {
              id: 'embed',
              label: 'Create Embeddings',
              description:
                'Generate vector embeddings for semantic search across past conversations.',
              icon: 'cpu',
              color: 'emerald',
            },
            {
              id: 'store',
              label: 'Store with Metadata',
              description:
                'Save to database with timestamp, user ID, topics, and searchable index.',
              icon: 'database',
              color: 'cyan',
            },
          ]}
          direction="horizontal"
          animated={true}
        />

        <SubSection title="Retrieval Strategies">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Recency:</strong> Most recent
              conversations first
            </li>
            <li>
              <strong className="text-slate-200">Relevance:</strong> Semantic
              similarity to current query
            </li>
            <li>
              <strong className="text-slate-200">Importance:</strong>{' '}
              Conversations marked as significant
            </li>
            <li>
              <strong className="text-slate-200">Hybrid:</strong> Combine
              recency + relevance scoring
            </li>
          </ul>

          <InfoBox type="info" title="Memory Decay">
            Implement memory decay: older memories get lower retrieval scores.
            This mimics human memory and prevents irrelevant old context from
            dominating recent interactions.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Semantic Memory (Facts & Knowledge)">
        <p>
          Semantic memory stores facts about users, their preferences, and
          learned knowledge. Unlike episodic memory, it's not tied to specific
          conversations.
        </p>

        <DiagramBlock
          title="Semantic Memory Structure"
          description="Structured facts extracted from interactions."
        >
          <pre className="text-xs">
            {`User Profile Memory
├── Demographics
│   ├── Name: "Alex Chen"
│   ├── Role: "Engineering Manager"
│   └── Company: "TechCorp"
│
├── Preferences
│   ├── Communication: "Prefers concise answers"
│   ├── Format: "Likes bullet points"
│   └── Expertise: "Advanced in Python, learning Rust"
│
├── Context
│   ├── Current project: "Migration to microservices"
│   ├── Team size: 8 engineers
│   └── Tech stack: ["Python", "PostgreSQL", "K8s"]
│
└── Learned Facts
    ├── "Allergic to peanuts" (from food discussion)
    ├── "Prefers morning meetings" (from scheduling)
    └── "Uses VS Code" (from tooling discussion)`}
          </pre>
        </DiagramBlock>

        <SubSection title="Fact Extraction Pipeline">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Entity extraction:</strong>{' '}
              Names, dates, places, products
            </li>
            <li>
              <strong className="text-slate-200">
                Relationship extraction:
              </strong>{' '}
              "User works at Company"
            </li>
            <li>
              <strong className="text-slate-200">Preference detection:</strong>{' '}
              Likes, dislikes, habits
            </li>
            <li>
              <strong className="text-slate-200">
                Contradiction resolution:
              </strong>{' '}
              Handle conflicting facts
            </li>
            <li>
              <strong className="text-slate-200">Confidence scoring:</strong>{' '}
              How certain is this fact?
            </li>
          </ul>
        </SubSection>

        <InfoBox type="warning" title="Privacy Considerations">
          Semantic memory stores personal information. Implement: user consent,
          data retention policies, right to deletion, and clear disclosure of
          what's being remembered.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Memory Storage Stack">
        <p>
          A production memory system typically uses multiple storage layers,
          each optimized for different access patterns.
        </p>

        <StackDiagram
          title="Production Memory Stack"
          description="Layered storage architecture for comprehensive AI memory. Hover over each layer to learn more."
          layers={[
            {
              id: 'hot',
              label: 'Hot Layer - Redis',
              description:
                'In-memory cache for active sessions and working memory. Sub-millisecond latency.',
              items: ['Sessions', 'Working Memory', 'Cache'],
              color: 'rose',
              height: 70,
            },
            {
              id: 'warm',
              label: 'Warm Layer - PostgreSQL',
              description:
                'Relational database for structured data. User profiles, conversation records, audit logs.',
              items: ['Users', 'Episodes', 'Facts', 'Audit Log'],
              color: 'amber',
              height: 70,
            },
            {
              id: 'semantic',
              label: 'Semantic Layer - Vector DB',
              description:
                "Vector database for semantic search across memories. Enables 'remember when...' queries.",
              items: ['Semantic Search', 'Episodic Search', 'Similarity'],
              color: 'emerald',
              height: 70,
            },
            {
              id: 'cold',
              label: 'Cold Layer - Object Storage',
              description:
                'Long-term archival storage for compliance and historical analysis. Low cost, high latency.',
              items: ['Archives', 'Backups', 'Compliance'],
              color: 'blue',
              height: 70,
            },
          ]}
          direction="down"
        />

        <ComparisonTable
          headers={['Storage', 'Best For', 'Latency', 'Cost', 'Scalability']}
          rows={[
            ['Redis', 'Session state, hot data', '< 1ms', 'Medium', 'Good'],
            ['PostgreSQL', 'Structured records', '1-10ms', 'Low', 'Excellent'],
            ['MongoDB', 'Flexible documents', '1-10ms', 'Low', 'Excellent'],
            ['Pinecone', 'Semantic search', '10-50ms', 'Medium', 'Excellent'],
            ['Qdrant', 'Self-hosted vectors', '10-50ms', 'Low', 'Good'],
            [
              'DynamoDB',
              'Serverless, key-value',
              '1-10ms',
              'Variable',
              'Excellent',
            ],
          ]}
        />
      </ContentSection>

      <ContentSection title="Tool Memory">
        <p>
          When AI agents use tools, they need to remember tool outputs,
          intermediate results, and execution state.
        </p>

        <SubSection title="Tool Execution Memory">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Call history:</strong> What
              tools were called and with what params
            </li>
            <li>
              <strong className="text-slate-200">Results cache:</strong> Avoid
              redundant tool calls
            </li>
            <li>
              <strong className="text-slate-200">Error memory:</strong> Remember
              failed approaches
            </li>
            <li>
              <strong className="text-slate-200">State tracking:</strong>{' '}
              Multi-step workflow progress
            </li>
          </ul>
        </SubSection>

        <SubSection title="Scratchpad Pattern">
          <DiagramBlock
            title="Agent Scratchpad"
            description="Working memory for multi-step reasoning."
          >
            <pre className="text-xs">
              {`Task: "Find the weather in the city where our CEO lives"

Scratchpad:
┌─────────────────────────────────────────────────────┐
│ Step 1: Need to find CEO's city                     │
│ Action: search_company_info("CEO location")         │
│ Result: "CEO John Smith is based in San Francisco"  │
│                                                     │
│ Step 2: Get weather for San Francisco               │
│ Action: get_weather("San Francisco")                │
│ Result: "72°F, Sunny"                               │
│                                                     │
│ Step 3: Formulate response                          │
│ Final: "The weather in San Francisco (where CEO     │
│         John Smith is based) is 72°F and sunny."    │
└─────────────────────────────────────────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Memory Lifecycle">
        <p>
          Memories go through distinct phases from creation to eventual
          deletion. Understanding this lifecycle helps design robust memory
          systems.
        </p>

        <TimelineDiagram
          title="Memory Lifecycle Stages"
          description="How memories are created, maintained, and eventually removed from the system."
          events={[
            {
              id: 'create',
              label: 'Creation',
              description:
                'Extract and store relevant information from user interactions.',
              status: 'completed',
              details: [
                'Parse conversation',
                'Extract entities',
                'Generate embeddings',
              ],
            },
            {
              id: 'retrieve',
              label: 'Retrieval',
              description:
                'Fetch relevant memories when building context for new requests.',
              status: 'completed',
              details: [
                'Semantic search',
                'Recency weighting',
                'Relevance scoring',
              ],
            },
            {
              id: 'update',
              label: 'Update',
              description:
                'Modify facts when new information contradicts or supplements old data.',
              status: 'current',
              details: [
                'Conflict resolution',
                'Confidence adjustment',
                'Version tracking',
              ],
            },
            {
              id: 'decay',
              label: 'Decay',
              description:
                'Reduce importance of old memories over time to prioritize recent context.',
              status: 'upcoming',
              details: [
                'Time-based decay',
                'Access frequency',
                'Importance scoring',
              ],
            },
            {
              id: 'delete',
              label: 'Deletion',
              description:
                'Remove memories on user request or when retention policy expires.',
              status: 'upcoming',
              details: ['User request', 'Policy expiry', 'GDPR compliance'],
            },
          ]}
          orientation="horizontal"
        />
      </ContentSection>

      <ContentSection title="Implementation Best Practices">
        <SubSection title="Production Checklist">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Define memory types needed for your use case</li>
            <li>☐ Implement context window management</li>
            <li>☐ Set up session storage with appropriate TTLs</li>
            <li>☐ Design fact extraction pipeline</li>
            <li>☐ Implement memory retrieval ranking</li>
            <li>☐ Add privacy controls and consent management</li>
            <li>☐ Set up data retention and deletion policies</li>
            <li>☐ Monitor memory usage and retrieval quality</li>
            <li>☐ Test memory behavior across sessions</li>
            <li>☐ Document what's stored and why</li>
          </ul>
        </SubSection>

        <InfoBox type="critical" title="Memory is Not Free">
          Every memory retrieval adds latency and cost. Be selective about what
          you store and retrieve. Profile your memory system to ensure it's
          adding value, not just complexity.
        </InfoBox>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Compute →
        </h3>
        <p className="text-slate-400 mb-4">
          Deep dive into GPU selection, VRAM planning, multi-GPU scaling, and
          cost optimization strategies.
        </p>
        <a
          href="/kb/compute"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Compute →
        </a>
      </div>
    </Layout>
  )
}
