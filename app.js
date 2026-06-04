let state = {
    activeRoute: '#/dashboard',
    sidebarCollapsed: false,
    kpis: {
        activeAgents: 12,
        toolCalls: 842,
        vectorQueries: 2400,
        catalogAccess: 158
    },
    agents: [
        { id: 'agent_alpha', name: 'Agent Alpha', type: 'Conversational Assistant', status: 'ACTIVE', tasks: 124, latency: 450, memory: '1.2 GB', lastActive: '2 min ago', model: 'claude-3-sonnet', prompt: 'You are an advanced analyst helper. Focus on explaining catalog relations and running vector matches.', tools: ['VectorSearch', 'UnityCatalog'], maxTokens: 4096, temp: 0.2 },
        { id: 'agent_beta', name: 'Agent Beta', type: 'Task Automator', status: 'IDLE', tasks: 87, latency: 310, memory: '850 MB', lastActive: '15 min ago', model: 'gpt-4o', prompt: 'You are an operations automator. Complete tasks step-by-step.', tools: ['ExternalAPI'], maxTokens: 2048, temp: 0.5 },
        { id: 'agent_gamma', name: 'Agent Gamma', type: 'Context Condenser', status: 'ACTIVE', tasks: 341, latency: 520, memory: '1.4 GB', lastActive: '1 min ago', model: 'llama-3', prompt: 'You are a summarization agent. Condense raw tool execution traces into clean bullet points.', tools: ['VectorSearch'], maxTokens: 8192, temp: 0.1 },
        { id: 'router_main', name: 'Router Main', type: 'Intent Classifier', status: 'ACTIVE', tasks: 912, latency: 120, memory: '512 MB', lastActive: '30 sec ago', model: 'gpt-4o', prompt: 'You are the primary dispatcher. Classify user queries and route to appropriate agents.', tools: ['VectorSearch', 'Genie', 'UnityCatalog', 'LangGraph'], maxTokens: 1024, temp: 0.0 },
        { id: 'genie_sql', name: 'Genie SQL Agent', type: 'SQL Execution Engine', status: 'ACTIVE', tasks: 521, latency: 750, memory: '2.1 GB', lastActive: '5 sec ago', model: 'claude-3-sonnet', prompt: 'Generate optimized SQL for Databricks. Verify schemas using Unity Catalog tools.', tools: ['Genie', 'UnityCatalog'], maxTokens: 4096, temp: 0.0 },
        { id: 'catalog_agent', name: 'Catalog Explorer', type: 'Metadata Inspector', status: 'IDLE', tasks: 198, latency: 680, memory: '980 MB', lastActive: '1 hr ago', model: 'gpt-4o', prompt: 'Manage and explore Unity Catalog hierarchies. Display column profiles and schema layouts.', tools: ['UnityCatalog'], maxTokens: 2048, temp: 0.3 },
        { id: 'summarizer_01', name: 'Summarizer 01', type: 'Report Synthesizer', status: 'ACTIVE', tasks: 76, latency: 380, memory: '720 MB', lastActive: '4 min ago', model: 'llama-3', prompt: 'Condense long contexts into brief descriptions.', tools: [], maxTokens: 4096, temp: 0.3 },
        { id: 'retriever_02', name: 'Retriever 02', type: 'Semantic Retreiver', status: 'ACTIVE', tasks: 432, latency: 280, memory: '1.1 GB', lastActive: '10 sec ago', model: 'claude-3-sonnet', prompt: 'Perform retrieval of embeddings and cross-reference with Pinecone.', tools: ['VectorSearch'], maxTokens: 2048, temp: 0.2 }
    ],
    tools: [
        { id: 'tool_uc', name: 'Unity Catalog', version: '2.4.1', provider: 'Databricks', status: 'ACTIVE', description: 'Central governance for catalogs, schemas, tables, and roles on Databricks.', endpoints: ['list_catalogs', 'get_schema', 'query_table', 'grant_permissions'], auth: 'Databricks PAT + OAuth2', governance: 'row-level security, column masking', icon: 'account_tree', enabled: true },
        { id: 'tool_vs', name: 'Vector Search', version: '1.0.8', provider: 'Pinecone', status: 'ACTIVE', description: 'High-performance semantic vector database for context retrieval and embeddings.', endpoints: ['upsert_vectors', 'similarity_search', 'fetch_by_id', 'delete_index'], auth: 'API Key', governance: 'Index: 1,536-dim, cosine similarity', icon: 'search_insights', enabled: true },
        { id: 'tool_genie', name: 'Genie SQL Agent', version: '4.2.0', provider: 'SQL Agent', status: 'ACTIVE', description: 'Natural language interface to SQL databases on Databricks Lakehouse.', endpoints: ['execute_query', 'explain_query', 'suggest_query', 'get_schema'], auth: 'Databricks SQL Warehouse', governance: 'NL-to-SQL capability enabled', icon: 'auto_fix_high', enabled: true },
        { id: 'tool_lg', name: 'LangGraph', version: '0.1.2', provider: 'Workflow', status: 'DEGRADED', description: 'Stateful multi-agent orchestration graphs with streaming trace execution.', endpoints: ['create_graph', 'run_graph', 'get_state', 'stream_events'], auth: 'LangSmith API Key', governance: 'Trace logging active', icon: 'mediation', enabled: true },
        { id: 'tool_ext', name: 'External API Connector', version: '1.0.0', provider: 'Custom', status: 'INACTIVE', description: 'Generic REST adapter connection for sending payloads to third-party endpoints.', endpoints: ['send_request', 'test_auth'], auth: 'Bearer Token / Basic Auth', governance: 'IP Whitelisting enforced', icon: 'api', enabled: false }
    ],
    workflows: [
        {
            id: 'wf_rag',
            name: 'RAG Pipeline',
            description: 'User Query -> Vector Search -> Context Retrieval -> LLM Synthesis',
            nodes: [
                { name: 'User Query', type: 'Trigger', x: 60, y: 110, icon: 'input', color: 'text-secondary' },
                { name: 'Intent Classifier', type: 'Router', x: 180, y: 110, icon: 'directions', color: 'text-primary' },
                { name: 'Vector Search', type: 'Tool', x: 320, y: 110, icon: 'search_insights', color: 'text-primary-bright' },
                { name: 'Response Output', type: 'Output', x: 460, y: 110, icon: 'output', color: 'text-tertiary' }
            ]
        },
        {
            id: 'wf_sql',
            name: 'SQL Analytics Agent',
            description: 'NL Query -> Genie SQL -> Unity Catalog -> Chart Output',
            nodes: [
                { name: 'NL Query', type: 'Trigger', x: 60, y: 110, icon: 'input', color: 'text-secondary' },
                { name: 'Genie Parser', type: 'Tool', x: 180, y: 110, icon: 'auto_fix_high', color: 'text-primary-bright' },
                { name: 'Unity Catalog Schema', type: 'Tool', x: 320, y: 110, icon: 'account_tree', color: 'text-primary-bright' },
                { name: 'Chart Output', type: 'Output', x: 460, y: 110, icon: 'analytics', color: 'text-tertiary' }
            ]
        },
        {
            id: 'wf_multi',
            name: 'Multi-Agent Router',
            description: 'Input -> Intent Classifier -> [branch to agents] -> Merge',
            nodes: [
                { name: 'User Input', type: 'Trigger', x: 60, y: 110, icon: 'input', color: 'text-secondary' },
                { name: 'Dispatcher', type: 'Router', x: 180, y: 110, icon: 'directions', color: 'text-primary' },
                { name: 'Sql Genie Agent', type: 'Tool', x: 300, y: 50, icon: 'auto_fix_high', color: 'text-primary-bright' },
                { name: 'Retrieval Agent', type: 'Tool', x: 300, y: 170, icon: 'search_insights', color: 'text-primary-bright' },
                { name: 'Merge Response', type: 'Output', x: 460, y: 110, icon: 'output', color: 'text-tertiary' }
            ]
        }
    ],
    catalog: {
        selectedTable: 'prod.sales.transactions',
        centerTab: 'schema',
        tree: {
            catalogs: [
                {
                    name: 'prod',
                    schemas: [
                        {
                            name: 'sales',
                            tables: [
                                { name: 'transactions', rows: '1,245,820', size: '42.5 MB', lastUpdate: '10m ago' },
                                { name: 'customers', rows: '542,000', size: '18.1 MB', lastUpdate: '1h ago' }
                            ]
                        }
                    ]
                },
                {
                    name: 'dev',
                    schemas: [
                        {
                            name: 'ml',
                            tables: [
                                { name: 'embeddings', rows: '15,200,000', size: '890.4 MB', lastUpdate: '1d ago' },
                                { name: 'model_registry', rows: '2,500', size: '5.2 MB', lastUpdate: '5h ago' }
                            ]
                        }
                    ]
                }
            ]
        }
    },
    governance: {
        activeTab: 'access',
        auditLogs: [
            { user: 'admin_01', action: 'query_table', resource: 'prod.sales.transactions', timestamp: '12:14:02', ip: '10.192.4.15', severity: 'INFO' },
            { user: 'agent_alpha', action: 'similarity_search', resource: 'dev.ml.embeddings', timestamp: '12:12:55', ip: '10.192.8.212', severity: 'INFO' },
            { user: 'dev_user_03', action: 'grant_permissions', resource: 'prod.sales.customers', timestamp: '11:45:10', ip: '10.14.88.9', severity: 'WARNING' },
            { user: 'agent_beta', action: 'execute_query', resource: 'prod.sales.transactions', timestamp: '10:05:44', ip: '10.192.8.44', severity: 'INFO' },
            { user: 'readonly_analyst', action: 'read_metadata', resource: 'dev.ml.model_registry', timestamp: '09:22:15', ip: '192.168.1.100', severity: 'INFO' },
            { user: 'agent_system', action: 'test_auth', resource: 'External API Connector', timestamp: '08:14:00', ip: '127.0.0.1', severity: 'CRITICAL' }
        ],
        policies: [
            { id: 'pol_pii', name: 'No PII Access Without Approval', scope: 'User/Agent Session', desc: 'Denies read actions containing email, tax IDs or customer phone metrics unless token matches admin context.', enabled: true },
            { id: 'pol_ext', name: 'Read-Only for External Agents', scope: 'external_api Namespace', desc: 'Restricts external API adapters to SELECT / read schema commands. Prevents modifications or writes.', enabled: true },
            { id: 'pol_rate', name: 'Rate Limit: 1000 calls/min', scope: 'Global Runtime', desc: 'Throttles downstream tool calling if tool execution per-minute exceeds 1000 requests.', enabled: true }
        ]
    },
    settings: {
        activeTab: 'general',
        apiKeys: [
            { name: 'production_keys', prefix: 'agentos_live_sk_8f2...', created: '2026-03-14', lastUsed: '2 min ago', scope: 'Global Read' },
            { name: 'development_token', prefix: 'agentos_dev_sk_9a1...', created: '2026-06-01', lastUsed: 'Just now', scope: 'Full Orchestration' }
        ]
    },
    logs: [
        { time: '12:30:01', agent: 'agent_alpha', action: 'query_vector_db', status: 'SUCCESS' },
        { time: '12:30:03', agent: 'router_main', action: 'classify_intent', status: 'SUCCESS' },
        { time: '12:30:05', agent: 'genie_sql', action: 'execute_read_query', status: 'SUCCESS' },
        { time: '12:30:08', agent: 'agent_beta', action: 'call_external_api', status: 'RETRY' },
        { time: '12:30:12', agent: 'agent_gamma', action: 'summarize_logs', status: 'SUCCESS' }
    ],
    notifications: [
        { id: 'n1', text: 'Genie SQL Warehouse scaled successfully.', time: '10m ago', type: 'info' },
        { id: 'n2', text: 'LangGraph graph returned DEGRADED state due to latency spikes.', time: '15m ago', type: 'warning' },
        { id: 'n3', text: 'Policy breach attempt by external connector throttled.', time: '1h ago', type: 'critical' }
    ]
};
let agentSortCol = '';
let agentSortDir = 'asc';
let logFilter = 'ALL';
let currentCatalog = 'prod';
let currentSchema = 'sales';
let currentTable = 'transactions';
let selectedBuilderWorkflow = 'wf_rag';
let selectedBuilderNodeIndex = null;
let isSimulating = false;
let settingsSubTab = 'general';
window.intervals = {};
window.onerror = function(msg, url, line, col, error) {
    showToast('System runtime exception — check console for details', 'error');
    return false;
};
window.addEventListener('load', () => {
    handleHashRoute();
    renderNotifications();
    renderAgentHealthMiniCards();
    renderAgentsTable();
    renderToolsGrid();
    loadWorkflowTemplate(selectedBuilderWorkflow);
    renderCatalogTreeView();
    updateCatalogCenterPanel();
    renderAuditLogs();
    renderPolicies();
    renderSettingsBox();
    window.intervals.logTicker = setInterval(generateFakeLog, 2500);
window.intervals.healthCards = setInterval(() => {
    state.agents.forEach(agent => {
        const card = document.querySelector(`.agent-health-card[data-id="${agent.id}"]`);
        if (card) {
            const badge = card.querySelector('.status-badge');
            if (badge && badge.innerText !== agent.status) {
                badge.innerText = agent.status;
                card.style.borderColor = 'var(--primary-bright)';
                setTimeout(() => card.style.borderColor = 'var(--border)', 500);
            }
            const lat = card.querySelector('.latency-text');
            if (lat) lat.innerText = agent.latency + 'ms';
        }
    });
}, 5000);
window.intervals.sparklines = setInterval(() => {
    const paths = document.querySelectorAll('.sparkline-path');
    paths.forEach(p => {
        p.style.transition = 'stroke-dashoffset 0.5s ease-in-out';
        p.style.strokeDashoffset = Math.floor(Math.random() * 20) - 10;
    });
    const values = document.querySelectorAll('.kpi-value');
    values.forEach(v => {
        v.classList.add('value-flash');
        setTimeout(() => v.classList.remove('value-flash'), 400);
    });
}, 6000);
    window.intervals.agentError = setInterval(toggleRandomAgentError, 30000);
});
window.addEventListener('hashchange', handleHashRoute);
function handleHashRoute() {
    let hash = window.location.hash || '#/dashboard';
    state.activeRoute = hash;
    let pageIdMap = {
        '#/dashboard': 'page-dashboard',
        '#/chat': 'page-chat',
        '#/agents': 'page-agents',
        '#/tools': 'page-tools',
        '#/workflows': 'page-workflows',
        '#/catalog': 'page-catalog',
        '#/governance': 'page-governance',
        '#/analytics': 'page-analytics',
        '#/settings': 'page-settings'
    };
    let targetPageId = pageIdMap[hash] || 'page-dashboard';
    document.querySelectorAll('.page-container').forEach(page => {
        if (page.id === targetPageId) {
            page.classList.remove('hidden');
            page.classList.add('opacity-0');
            setTimeout(() => {
                page.classList.remove('opacity-0');
                page.classList.add('opacity-100');
            }, 50);
            if (targetPageId === 'page-dashboard') {
                requestAnimationFrame(() => triggerKpiAnimations());
            } else if (targetPageId === 'page-analytics') {
                setTimeout(() => triggerAnalyticsAnimations(), 100);
            }
        } else {
            page.classList.add('hidden');
        }
    });
    document.querySelectorAll('.sidebar-link').forEach(link => {
        if (link.getAttribute('href') === hash) {
            link.classList.add('border-primary-bright', 'text-primary-bright', 'bg-primary-bright/5');
            link.classList.remove('border-transparent', 'text-text-muted');
        } else {
            link.classList.remove('border-primary-bright', 'text-primary-bright', 'bg-primary-bright/5');
            link.classList.add('border-transparent', 'text-text-muted');
        }
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        let icon = link.querySelector('span');
        if (link.getAttribute('href') === hash) {
            link.classList.add('text-primary-bright');
            link.classList.remove('text-text-muted');
            link.setAttribute('aria-current', 'page');
            if (icon) icon.classList.add('glow-cyan');
        } else {
            link.classList.remove('text-primary-bright');
            link.classList.add('text-text-muted');
            link.removeAttribute('aria-current');
            if (icon) icon.classList.remove('glow-cyan');
        }
    });
}
function triggerKpiAnimations() {
    animateKpiCount('kpi-agents', 0, state.kpis.activeAgents, 1000);
    animateKpiCount('kpi-calls', 0, state.kpis.toolCalls, 1200);
    animateKpiCount('kpi-vector', 0, state.kpis.vectorQueries, 1200);
    animateKpiCount('kpi-catalog', 0, state.kpis.catalogAccess, 1000);
}
function animateKpiCount(id, start, end, duration) {
    let el = document.getElementById(id);
    if (!el) return;
    let range = end - start;
    let current = start;
    let increment = end > start ? 1 : -1;
    let stepTime = Math.abs(Math.floor(duration / range));
    let timer = setInterval(() => {
        current += Math.ceil(range / 30);
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        if (end >= 1000) {
            el.innerText = (current / 1000).toFixed(1) + 'k';
        } else {
            el.innerText = current;
        }
    }, Math.max(stepTime, 20));
}
function generateFakeLog() {
    let actionsPool = [
        { action: 'list_catalogs', tools: 'UnityCatalog' },
        { action: 'similarity_search', tools: 'VectorSearch' },
        { action: 'explain_query', tools: 'Genie' },
        { action: 'run_graph', tools: 'LangGraph' },
        { action: 'upsert_vectors', tools: 'VectorSearch' },
        { action: 'execute_query', tools: 'Genie' }
    ];
    let statusPool = ['SUCCESS', 'SUCCESS', 'SUCCESS', 'RETRY', 'ERROR'];
    let agentObj = state.agents[Math.floor(Math.random() * state.agents.length)];
    let taskObj = actionsPool[Math.floor(Math.random() * actionsPool.length)];
    let status = statusPool[Math.floor(Math.random() * statusPool.length)];
    let now = new Date();
    let timeStr = now.toTimeString().split(' ')[0];
    let newLog = {
        time: timeStr,
        agent: agentObj.id,
        action: taskObj.action,
        status: status
    };
    state.logs.push(newLog);
    if (state.logs.length > 30) state.logs.shift();
    renderDashboardLogs();
    state.kpis.toolCalls = Math.min(1500, state.kpis.toolCalls + Math.floor(Math.random() * 5) - 2);
    let callsEl = document.getElementById('kpi-calls');
    if (callsEl) callsEl.innerText = state.kpis.toolCalls;
}
function renderDashboardLogs() {
    let feed = document.getElementById('dashboard-log-feed');
    if (!feed) return;
    feed.innerHTML = '';
    let filtered = state.logs.filter(l => {
        if (logFilter === 'ALL') return true;
        return l.status === logFilter;
    });
    filtered.forEach(log => {
        let row = document.createElement('div');
        row.className = 'flex justify-between items-center log-fade-in py-1 border-b border-border/10';
        let statusColor = 'text-tertiary';
        if (log.status === 'ERROR') statusColor = 'text-error font-bold';
        if (log.status === 'RETRY') statusColor = 'text-secondary font-bold';
        row.innerHTML = `
            <div class="flex gap-2">
                <span class="text-text-muted/65 font-mono">[${log.time}]</span>
                <span class="text-primary font-bold">${log.agent}</span>
                <span class="text-text-muted">&rarr;</span>
                <span class="text-white">${log.action}</span>
            </div>
            <span class="${statusColor}">${log.status}</span>
        `;
        feed.appendChild(row);
    });
    feed.scrollTop = feed.scrollHeight;
}
function setLogFilter(filter) {
    logFilter = filter;
    document.querySelectorAll('.log-filter-btn').forEach(btn => {
        if (btn.innerText === filter) {
            btn.classList.add('bg-primary-bright/10', 'border-primary-bright/20', 'text-primary-bright', 'font-semibold');
            btn.classList.remove('border-border', 'text-text-muted');
        } else {
            btn.classList.remove('bg-primary-bright/10', 'border-primary-bright/20', 'text-primary-bright', 'font-semibold');
            btn.classList.add('border-border', 'text-text-muted');
        }
    });
    renderDashboardLogs();
}
function renderAgentHealthMiniCards() {
    let container = document.getElementById('agent-health-scroll');
    if (!container) return;
    container.innerHTML = '';
    state.agents.forEach(a => {
        let statusBadgeColor = 'bg-tertiary pulse-mint';
        let statusText = 'ACTIVE';
        if (a.status === 'IDLE') {
            statusBadgeColor = 'bg-text-muted';
            statusText = 'IDLE';
        } else if (a.status === 'ERROR') {
            statusBadgeColor = 'bg-error pulse-red';
            statusText = 'ERROR';
        }
        let card = document.createElement('div');
        card.className = 'glass-panel p-4 rounded-xl flex-shrink-0 w-60 space-y-3 cursor-pointer hover:border-primary-bright transition-all select-none';
        card.onclick = () => {
            window.location.hash = '#/agents';
            setTimeout(() => expandAgentDetails(a.id), 100);
        };
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="font-headline font-bold text-white text-sm">${a.name}</span>
                <span class="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-border text-[9px] font-mono">
                    <span class="w-1.5 h-1.5 rounded-full ${statusBadgeColor}"></span>
                    ${statusText}
                </span>
            </div>
            <div class="text-[11px] font-mono space-y-1">
                <p class="text-text-muted truncate">Task: <span class="text-white">${a.prompt.substring(0, 24)}...</span></p>
                <div class="flex justify-between">
                    <span class="text-text-muted">Latency:</span>
                    <span class="text-primary-bright font-bold">${a.latency} ms</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}
function toggleRandomAgentError() {
    let eligible = state.agents.filter(a => a.status === 'ACTIVE');
    if (eligible.length === 0) return;
    let target = eligible[Math.floor(Math.random() * eligible.length)];
    target.status = 'ERROR';
    showToast(`Critical failure detected on ${target.name}. Connection timed out during execution.`, 'error');
    addNotification(`Agent Health Alarm: ${target.name} state error.`, 'critical');
    renderAgentHealthMiniCards();
    renderAgentsTable();
    setTimeout(() => {
        target.status = 'ACTIVE';
        showToast(`Auto-restarting agent pipeline. Connection restored on ${target.name}.`, 'info');
        renderAgentHealthMiniCards();
        renderAgentsTable();
    }, 8000);
}
function showNodeConfig(nodeType) {
    let drawer = document.getElementById('global-drawer');
    let title = document.getElementById('drawer-title');
    let subtitle = document.getElementById('drawer-subtitle');
    let content = document.getElementById('drawer-content');
    drawer.classList.remove('translate-x-full');
    let nodeConfigs = {
        'USER': {
            title: 'USER GATEWAY NODE',
            sub: 'REST Endpoint / WebSocket Stream',
            config: {
                endpoint: '/api/v2/agent/query',
                protocol: 'JSON/UTF-8',
                rateLimit: '120 requests/sec per API client key',
                corsAllowed: '*',
                authEnforced: 'Databricks Token Exchange'
            }
        },
        'ROUTER': {
            title: 'INTENT CLASSIFIER ROUTER',
            sub: 'GPT-4o routing engine',
            config: {
                model: 'gpt-4o-mini',
                temperature: 0.0,
                dispatchTargets: ['VectorSearch', 'GenieSql', 'UnityCatalog'],
                fallbackTarget: 'response_synthesizer',
                maxTokens: 512
            }
        },
        'DISPATCH': {
            title: 'TOOL DISPATCH ORCHESTRATOR',
            sub: 'LangGraph multi-agent scheduler',
            config: {
                graphState: 'stateful_conversation',
                recursionLimit: 25,
                traceLogging: 'LangSmith enabled',
                parallelExecution: true
            }
        },
        'VECTOR': {
            title: 'PINECONE VECTOR INDEX',
            sub: 'Vector Search v1.0.8',
            config: {
                dimension: 1536,
                metric: 'cosine_similarity',
                namespaces: ['prod_customer_embeddings', 'sales_transactions'],
                hitThreshold: 0.85
            }
        },
        'GENIE': {
            title: 'GENIE SQL WAREHOUSE',
            sub: 'NL-to-SQL Exec v4.2.0',
            config: {
                warehouseId: 'db_warehouse_sales_prod',
                catalogSync: true,
                maxRowLimit: 10000,
                isolationLevel: 'READ_COMMITTED'
            }
        },
        'UC': {
            title: 'UNITY CATALOG EXPLORER',
            sub: 'Databricks governance namespace',
            config: {
                catalog: 'prod',
                schemas: ['sales', 'ml'],
                rowLevelSecurity: 'active',
                columnMaskingRules: 4
            }
        },
        'RESPONSE': {
            title: 'RESPONSE SYNTHESIZER',
            sub: 'Final answer generator',
            config: {
                model: 'claude-3-sonnet',
                temp: 0.3,
                outputFormat: 'Markdown + Code tables',
                tokenShield: 'pii_filtering_active'
            }
        }
    };
    let data = nodeConfigs[nodeType] || nodeConfigs['USER'];
    title.innerText = data.title;
    subtitle.innerText = data.sub;
    content.innerHTML = `
        <div class="space-y-4 font-mono text-xs">
            <div class="p-3 bg-surface border border-border rounded-lg space-y-2">
                <span class="text-primary-bright font-bold">Node State:</span>
                <span class="px-1.5 py-0.5 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded font-bold">ACTIVE</span>
            </div>
            <div class="space-y-1">
                <label class="text-text-muted text-[10px] uppercase font-bold">Configuration JSON:</label>
                <pre class="bg-custom-dark p-3 border border-border rounded-lg overflow-x-auto text-[11px] text-primary select-all select-text font-mono">${JSON.stringify(data.config, null, 2)}</pre>
            </div>
            <button onclick="closeGlobalDrawer()" class="w-full py-2 bg-primary-bright text-bg font-headline font-bold rounded-lg mt-4 transition-colors">CLOSE INSPECTOR</button>
        </div>
    `;
}
function closeGlobalDrawer() {
    document.getElementById('global-drawer').classList.add('translate-x-full');
}
function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) return;
    let toast = document.createElement('div');
    toast.className = 'glass-panel p-4 rounded-xl flex items-start gap-3 w-80 translate-y-6 opacity-0 transition-all duration-300 font-body pointer-events-auto select-text';
    let icon = 'info';
    let iconColor = 'text-primary-bright';
    if (type === 'error') {
        icon = 'error';
        iconColor = 'text-error';
        toast.classList.add('border-error');
    } else if (type === 'success') {
        icon = 'check_circle';
        iconColor = 'text-tertiary';
    }
    toast.innerHTML = `
        <span class="material-symbols-outlined ${iconColor} mt-0.5">${icon}</span>
        <div class="flex-1 text-xs">
            <p class="text-white font-bold leading-tight">System Notice</p>
            <p class="text-text-muted mt-1 leading-normal">${message}</p>
        </div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.remove('translate-y-6', 'opacity-0');
    }, 50);
    setTimeout(() => {
        toast.classList.add('translate-y-6', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}
function toggleNotificationsMenu() {
    let menu = document.getElementById('notifications-menu');
    menu.classList.toggle('hidden');
}
function renderNotifications() {
    let list = document.getElementById('notifications-list');
    let count = document.getElementById('notif-count');
    if (!list || !count) return;
    count.innerText = state.notifications.length;
    if (state.notifications.length === 0) {
        list.innerHTML = '<p class="text-xs text-text-muted text-center py-4 font-mono">No alerts logged</p>';
        return;
    }
    list.innerHTML = '';
    state.notifications.forEach(n => {
        let color = 'text-primary';
        if (n.type === 'warning') color = 'text-secondary';
        if (n.type === 'critical') color = 'text-error';
        let div = document.createElement('div');
        div.className = 'p-2 bg-surface rounded border border-border/50 text-[11px] space-y-1 font-mono';
        div.innerHTML = `
            <div class="flex justify-between">
                <span class="font-bold ${color}">${n.type.toUpperCase()}</span>
                <span class="text-[9px] text-text-muted">${n.time}</span>
            </div>
            <p class="text-white select-text">${n.text}</p>
        `;
        list.appendChild(div);
    });
}
function addNotification(text, type = 'info') {
    state.notifications.unshift({
        id: Math.random().toString(),
        text: text,
        time: 'Just now',
        type: type
    });
    renderNotifications();
}
function clearNotifications() {
    state.notifications = [];
    renderNotifications();
    showToast('All notifications cleared.', 'success');
}
window.addEventListener('click', (e) => {
    let notifBox = document.getElementById('notifications-menu');
    if (notifBox && !notifBox.contains(e.target) && !e.target.innerText.includes('notifications')) {
        notifBox.classList.add('hidden');
    }
});
function toggleSidebarCollapse() {
    let sidebar = document.getElementById('sidebar');
    let icon = document.getElementById('collapse-icon');
    state.sidebarCollapsed = !state.sidebarCollapsed;
    if (state.sidebarCollapsed) {
        sidebar.classList.remove('w-64');
        sidebar.classList.add('w-20');
        icon.innerText = 'menu';
        document.querySelectorAll('.sidebar-text').forEach(t => t.classList.add('hidden'));
        document.querySelectorAll('.sidebar-label').forEach(t => t.classList.add('opacity-0'));
    } else {
        sidebar.classList.remove('w-20');
        sidebar.classList.add('w-64');
        icon.innerText = 'menu_open';
        document.querySelectorAll('.sidebar-text').forEach(t => t.classList.remove('hidden'));
        document.querySelectorAll('.sidebar-label').forEach(t => t.classList.remove('opacity-0'));
    }
}
function renderAgentsTable() {
    let tbody = document.getElementById('agents-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    let sorted = [...state.agents];
    if (agentSortCol) {
        sorted.sort((a, b) => {
            let valA = a[agentSortCol];
            let valB = b[agentSortCol];
            if (typeof valA === 'string') {
                return agentSortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }
            return agentSortDir === 'asc' ? valA - valB : valB - valA;
        });
    }
    sorted.forEach(a => {
        let tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-high/20 transition-all font-mono text-xs border-b border-border/50 cursor-pointer';
        tr.id = `agent-row-${a.id}`;
        tr.setAttribute('onclick', `toggleAgentRowExpand('${a.id}')`);
        let statusColor = 'text-tertiary';
        let dotPulse = 'pulse-mint';
        if (a.status === 'IDLE') {
            statusColor = 'text-text-muted';
            dotPulse = '';
        } else if (a.status === 'ERROR') {
            statusColor = 'text-error font-bold';
            dotPulse = 'pulse-red';
        }
        tr.innerHTML = `
            <td class="p-4 font-bold text-white">${a.id}</td>
            <td class="p-4 text-white">${a.name}</td>
            <td class="p-4 text-text-muted">${a.type}</td>
            <td class="p-4">
                <span class="flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full ${statusColor.includes('error') ? 'bg-error' : (statusColor.includes('muted') ? 'bg-text-muted' : 'bg-tertiary')} ${dotPulse}"></span>
                    <span class="${statusColor}">${a.status}</span>
                </span>
            </td>
            <td class="p-4 text-right text-white font-bold">${a.tasks}</td>
            <td class="p-4 text-right text-primary-bright">${a.latency}ms</td>
            <td class="p-4 text-text-muted">${a.memory}</td>
            <td class="p-4 text-[11px] text-text-muted">${a.lastActive}</td>
            <td class="p-4 text-center" onclick="event.stopPropagation()">
                <div class="flex gap-2 justify-center">
                    <button onclick="triggerAgentAction('${a.id}', 'pause')" class="p-1 text-secondary hover:text-white"><span class="material-symbols-outlined text-sm">pause</span></button>
                    <button onclick="triggerAgentAction('${a.id}', 'restart')" class="p-1 text-primary hover:text-white"><span class="material-symbols-outlined text-sm">refresh</span></button>
                    <button onclick="triggerAgentAction('${a.id}', 'terminate')" class="p-1 text-error hover:text-white"><span class="material-symbols-outlined text-sm">cancel</span></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
        let detailTr = document.createElement('tr');
        detailTr.id = `agent-detail-${a.id}`;
        detailTr.className = 'hidden bg-surface-high/10';
        detailTr.innerHTML = `
            <td colspan="9" class="p-5">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 font-body text-xs">
                    <div class="space-y-2">
                        <p class="text-text-muted font-mono font-bold uppercase text-[10px]">Current Tool chain</p>
                        <div class="flex flex-wrap gap-2">
                            ${a.tools.length > 0 ? a.tools.map(t => `<span class="px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary-bright font-mono rounded">${t}</span>`).join('') : '<span class="text-text-muted italic font-mono">No tools assigned</span>'}
                        </div>
                        <div class="pt-3">
                            <p class="text-text-muted font-mono font-bold uppercase text-[10px] mb-1">Max Token progress</p>
                            <div class="w-full bg-surface border border-border h-3 rounded overflow-hidden">
                                <div class="bg-primary h-full" style="width: 42%"></div>
                            </div>
                            <span class="font-mono text-[9px] text-text-muted">Used: 1,720 / max: ${a.maxTokens}</span>
                        </div>
                    </div>
                    <div class="space-y-2">
                        <p class="text-text-muted font-mono font-bold uppercase text-[10px]">System Prompt preview</p>
                        <p class="text-white bg-bg p-3 border border-border rounded-lg leading-relaxed select-text">${a.prompt}</p>
                    </div>
                    <div class="flex flex-col justify-between items-end">
                        <button onclick="openAgentTraceView('${a.id}')" class="px-4 py-2 bg-primary-bright text-bg font-headline font-bold rounded-lg flex items-center gap-1.5 self-end">
                            <span class="material-symbols-outlined text-sm font-bold">query_stats</span>
                            VIEW TRACE TIMELINE
                        </button>
                        <span class="font-mono text-[10px] text-text-muted">Orchestrator engine: LangGraph v0.1.2</span>
                    </div>
                </div>
            </td>
        `;
        tbody.appendChild(detailTr);
    });
}
function sortAgentsTable(col) {
    if (agentSortCol === col) {
        agentSortDir = agentSortDir === 'asc' ? 'desc' : 'asc';
    } else {
        agentSortCol = col;
        agentSortDir = 'asc';
    }
    renderAgentsTable();
}
function toggleAgentRowExpand(id) {
    let detail = document.getElementById(`agent-detail-${id}`);
    let row = document.getElementById(`agent-row-${id}`);
    if (detail.classList.contains('hidden')) {
        detail.classList.remove('hidden');
        row.classList.add('bg-surface-high/20');
    } else {
        detail.classList.add('hidden');
        row.classList.remove('bg-surface-high/20');
    }
}
function triggerAgentAction(id, action) {
    let agent = state.agents.find(a => a.id === id);
    if (!agent) return;
    if (action === 'pause') {
        agent.status = 'IDLE';
        showToast(`Agent ${agent.name} is now IDLE.`, 'info');
    } else if (action === 'restart') {
        agent.status = 'ACTIVE';
        showToast(`Agent ${agent.name} restarted successfully.`, 'success');
    } else if (action === 'terminate') {
        agent.status = 'ERROR';
        showToast(`Agent ${agent.name} execution halted.`, 'error');
    }
    renderAgentHealthMiniCards();
    renderAgentsTable();
}
function openDeployModal() {
    let modal = document.getElementById('deploy-agent-modal');
    let card = document.getElementById('deploy-modal-card');
    modal.classList.remove('opacity-0', 'pointer-events-none');
    card.classList.remove('scale-95');
}
function closeDeployModal() {
    let modal = document.getElementById('deploy-agent-modal');
    let card = document.getElementById('deploy-modal-card');
    modal.classList.add('opacity-0', 'pointer-events-none');
    card.classList.add('scale-95');
}
function submitDeployAgentForm(e) {
    e.preventDefault();
    let name = document.getElementById('deploy-agent-name').value.trim();
    let model = document.getElementById('deploy-agent-model').value;
    let prompt = document.getElementById('deploy-agent-prompt').value.trim();
    let maxTokens = document.getElementById('deploy-agent-tokens').value;
    let temp = document.getElementById('deploy-agent-temp').value;
    let tools = [];
    document.querySelectorAll('#deploy-agent-modal input[type="checkbox"]:checked').forEach(cb => {
        tools.push(cb.value);
    });
    let newAgentId = name.toLowerCase().replace(/\s+/g, '_');
    let newAgent = {
        id: newAgentId,
        name: name,
        type: 'Custom Orchestrated',
        status: 'DEPLOYING...',
        tasks: 0,
        latency: 0,
        memory: '0 MB',
        lastActive: 'Just now',
        model: model,
        prompt: prompt,
        tools: tools,
        maxTokens: parseInt(maxTokens),
        temp: parseFloat(temp)
    };
    state.agents.push(newAgent);
    closeDeployModal();
    renderAgentsTable();
    renderAgentHealthMiniCards();
    showToast(`Initiating Kubernetes deployment for ${name}...`, 'info');
    setTimeout(() => {
        newAgent.status = 'ACTIVE';
        newAgent.memory = '320 MB';
        newAgent.latency = 220;
        renderAgentsTable();
        renderAgentHealthMiniCards();
        showToast(`Agent '${name}' successfully registered and online.`, 'success');
        addNotification(`Fleet update: instance '${name}' deployed.`, 'info');
    }, 3000);
}
function openAgentTraceView(id) {
    let agent = state.agents.find(a => a.id === id);
    if (!agent) return;
    let drawer = document.getElementById('global-drawer');
    let title = document.getElementById('drawer-title');
    let subtitle = document.getElementById('drawer-subtitle');
    let content = document.getElementById('drawer-content');
    title.innerText = `${agent.name.toUpperCase()} TRACE`;
    subtitle.innerText = `execution logs & tool timings`;
    drawer.classList.remove('translate-x-full');
    content.innerHTML = `
        <div class="space-y-6 font-mono text-xs">
            <!-- Performance SVG line chart -->
            <div class="glass-panel p-3 rounded-lg space-y-1.5">
                <span class="text-[10px] text-text-muted font-bold block uppercase">Latency performance history (ms)</span>
                <svg class="w-full h-24" viewBox="0 0 200 80">
                    <path fill="none" stroke="#00d4ff" stroke-width="1.5" d="M 10 70 L 40 40 L 80 50 L 120 20 L 160 45 L 190 35"></path>
                    <circle cx="120" cy="20" r="3.5" fill="#00d4ff" class="pulse-cyan"></circle>
                    <text x="125" y="18" fill="white" font-size="8">200ms</text>
                </svg>
            </div>
            <!-- Conversation traces -->
            <div class="space-y-3">
                <span class="text-[10px] text-text-muted font-bold block uppercase">Conversation chain timeline</span>
                <div class="space-y-3 border-l-2 border-border/80 pl-4 py-1 ml-2">
                    <div class="relative space-y-1">
                        <span class="absolute -left-6 top-1.5 w-2.5 h-2.5 bg-secondary rounded-full border border-bg"></span>
                        <p class="text-[10px] text-text-muted">USER QUERY (12:14:02)</p>
                        <p class="text-white bg-surface p-2 border border-border rounded select-text leading-relaxed">Calculate the total daily transaction amounts in prod.sales grouped by product category.</p>
                    </div>
                    <div class="relative space-y-1">
                        <span class="absolute -left-6 top-1.5 w-2.5 h-2.5 bg-primary-bright rounded-full border border-bg"></span>
                        <p class="text-[10px] text-text-muted">AGENT TOOL CALL (12:14:03)</p>
                        <div class="bg-surface/50 border border-border p-2 rounded space-y-1">
                            <p class="text-primary font-bold">tool: Unity Catalog v2.4.1</p>
                            <p class="text-white text-[10px] bg-custom-dark p-1 rounded overflow-x-auto select-text font-mono">endpoint: get_schema("prod.sales.transactions")</p>
                            <p class="text-tertiary">status: SUCCESS (15ms)</p>
                        </div>
                    </div>
                    <div class="relative space-y-1">
                        <span class="absolute -left-6 top-1.5 w-2.5 h-2.5 bg-primary-bright rounded-full border border-bg"></span>
                        <p class="text-[10px] text-text-muted">AGENT TOOL CALL (12:14:04)</p>
                        <div class="bg-surface/50 border border-border p-2 rounded space-y-1">
                            <p class="text-primary font-bold">tool: Genie SQL Agent v4.2.0</p>
                            <p class="text-white text-[10px] bg-custom-dark p-1 rounded overflow-x-auto select-text font-mono">endpoint: execute_query("SELECT category, SUM(amount) FROM...")</p>
                            <p class="text-tertiary">status: SUCCESS (435ms)</p>
                        </div>
                    </div>
                    <div class="relative space-y-1">
                        <span class="absolute -left-6 top-1.5 w-2.5 h-2.5 bg-tertiary rounded-full border border-bg"></span>
                        <p class="text-[10px] text-text-muted">AGENT RESPONSE (12:14:05)</p>
                        <p class="text-white bg-surface p-2 border border-border rounded select-text leading-relaxed">Here is the transaction summary from your catalog database...</p>
                    </div>
                </div>
            </div>
            <button onclick="closeGlobalDrawer()" class="w-full py-2 bg-primary-bright text-bg font-headline font-bold rounded-lg transition-colors">CLOSE TRACE</button>
        </div>
    `;
}
let selectedToolTab = 'ALL';
function renderToolsGrid() {
    let grid = document.getElementById('tools-grid');
    if (!grid) return;
    grid.innerHTML = '';
    let searchVal = document.getElementById('tool-search').value.toLowerCase().trim();
    let filtered = state.tools.filter(t => {
        if (selectedToolTab !== 'ALL' && t.status !== selectedToolTab) return false;
        if (searchVal) {
            return t.name.toLowerCase().includes(searchVal) ||
                   t.provider.toLowerCase().includes(searchVal) ||
                   t.endpoints.some(e => e.toLowerCase().includes(searchVal));
        }
        return true;
    });
    filtered.forEach(t => {
        let card = document.createElement('div');
        card.className = 'glass-panel p-5 rounded-xl flex flex-col justify-between group hover:border-primary-bright transition-all duration-300';
        let badgeColor = 'bg-tertiary/10 text-tertiary border-tertiary/20';
        let pulseStyle = 'pulse-mint bg-tertiary';
        if (t.status === 'DEGRADED') {
            badgeColor = 'bg-secondary/10 text-secondary border-secondary/20';
            pulseStyle = 'pulse-amber bg-secondary';
        } else if (t.status === 'INACTIVE') {
            badgeColor = 'bg-surface-high text-text-muted border-border';
            pulseStyle = 'bg-text-muted';
        }
        card.innerHTML = `
            <div class="space-y-4">
                <div class="flex justify-between items-start">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-surface-high/60 border border-border flex items-center justify-center rounded-lg text-primary">
                            <span class="material-symbols-outlined text-2xl font-bold">${t.icon}</span>
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 class="font-headline font-bold text-white text-base">${t.name}</h3>
                                <span class="px-1.5 py-0.5 rounded border text-[9px] font-mono font-semibold ${badgeColor}">${t.version}</span>
                            </div>
                            <p class="text-[10px] text-text-muted font-mono uppercase tracking-wider">${t.provider}</p>
                        </div>
                    </div>
                    <!-- Enable Toggle Switch -->
                    <label class="relative inline-flex items-center cursor-pointer select-none">
                        <input type="checkbox" ${t.enabled ? 'checked' : ''} onchange="toggleToolEnable('${t.id}')" class="sr-only peer" />
                        <div class="w-9 h-5 bg-surface border border-border rounded-full peer peer-focus:ring-0 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-border after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-primary-bright"></div>
                    </label>
                </div>
                ${t.status === 'DEGRADED' ? `
                    <div class="p-3 bg-secondary/10 border border-secondary/20 text-secondary text-[11px] rounded-lg font-mono">
                        <strong>Warning:</strong> LangGraph server connection experiencing 12% execution packet loss.
                    </div>
                ` : ''}
                <p class="text-xs text-text-muted leading-relaxed font-body">${t.description}</p>
                <div class="grid grid-cols-2 gap-4 font-mono text-[10px] bg-bg/50 p-3 rounded-lg border border-border">
                    <div>
                        <span class="text-text-muted block font-semibold uppercase text-[9px]">Endpoints list</span>
                        <span class="text-white">${t.endpoints.length} APIs available</span>
                    </div>
                    <div>
                        <span class="text-text-muted block font-semibold uppercase text-[9px]">Security mode</span>
                        <span class="text-white truncate block w-28" title="${t.auth}">${t.auth}</span>
                    </div>
                </div>
            </div>
            <div class="flex justify-between items-center mt-5 pt-4 border-t border-border/50">
                <button onclick="openToolConfigDrawer('${t.id}')" class="px-3.5 py-1.5 bg-surface-high hover:bg-surface border border-border hover:border-primary text-white text-[11px] font-headline font-bold rounded transition-colors uppercase">
                    Configure
                </button>
                <span class="flex items-center gap-1.5 text-[10px] font-mono">
                    <span class="w-1.5 h-1.5 rounded-full ${pulseStyle}"></span>
                    ${t.status}
                </span>
            </div>
        `;
        grid.appendChild(card);
    });
}
function toggleToolEnable(id) {
    let tool = state.tools.find(t => t.id === id);
    if (!tool) return;
    tool.enabled = !tool.enabled;
    if (tool.enabled) {
        tool.status = tool.id === 'tool_lg' ? 'DEGRADED' : 'ACTIVE';
        showToast(`${tool.name} was enabled.`, 'success');
    } else {
        tool.status = 'INACTIVE';
        showToast(`${tool.name} is now disabled.`, 'info');
    }
    renderToolsGrid();
}
function setToolTab(tab) {
    selectedToolTab = tab;
    document.querySelectorAll('.tool-tab-btn').forEach(btn => {
        if (btn.innerText === tab) {
            btn.classList.add('bg-primary-bright/10', 'text-primary-bright', 'font-bold');
            btn.classList.remove('text-text-muted');
        } else {
            btn.classList.remove('bg-primary-bright/10', 'text-primary-bright', 'font-bold');
            btn.classList.add('text-text-muted');
        }
    });
    renderToolsGrid();
}
function filterTools() {
    renderToolsGrid();
}
function openRegisterToolDrawer() {
    let drawer = document.getElementById('register-tool-drawer');
    drawer.classList.remove('translate-x-full');
}
function closeRegisterToolDrawer() {
    document.getElementById('register-tool-drawer').classList.add('translate-x-full');
}
function testMcpConnection() {
    let icon = document.getElementById('test-conn-icon');
    let text = document.getElementById('test-conn-text');
    icon.classList.add('animate-spin');
    text.innerText = 'VERIFYING ENDPOINTS...';
    setTimeout(() => {
        icon.classList.remove('animate-spin');
        icon.innerText = 'check_circle';
        text.innerText = 'CONNECTION SUCCESSFUL!';
        text.classList.remove('text-primary');
        text.classList.add('text-tertiary');
        showToast('MCP Server verified: OpenAPI specification compiled.', 'success');
    }, 2000);
}
function submitRegisterToolForm(e) {
    e.preventDefault();
    let name = document.getElementById('reg-tool-name').value.trim();
    let version = document.getElementById('reg-tool-version').value.trim();
    let auth = document.getElementById('reg-tool-auth').value;
    let url = document.getElementById('reg-tool-url').value.trim();
    let newToolId = 'tool_' + name.toLowerCase().replace(/\s+/g, '_');
    let newTool = {
        id: newToolId,
        name: name,
        version: version,
        provider: 'Custom Endpoint',
        status: 'ACTIVE',
        description: `Self-registered Model Context Protocol connector routing to URL: ${url}`,
        endpoints: ['fetch_resource', 'parse_spec'],
        auth: auth,
        governance: 'Sandbox Isolation',
        icon: 'api',
        enabled: true
    };
    state.tools.push(newTool);
    closeRegisterToolDrawer();
    renderToolsGrid();
    showToast(`MCP ${name} successfully compiled and verified.`, 'success');
}
function openToolConfigDrawer(id) {
    let tool = state.tools.find(t => t.id === id);
    if (!tool) return;
    let drawer = document.getElementById('global-drawer');
    let title = document.getElementById('drawer-title');
    let subtitle = document.getElementById('drawer-subtitle');
    let content = document.getElementById('drawer-content');
    title.innerText = `Configure ${tool.name}`;
    subtitle.innerText = `Edit parameters & scopes`;
    drawer.classList.remove('translate-x-full');
    content.innerHTML = `
        <div class="space-y-4 font-mono text-xs">
            <div>
                <label class="text-text-muted uppercase text-[9px] font-bold block mb-1">Sandbox Scope Level</label>
                <select class="w-full bg-surface border border-border text-white py-1.5 px-3 rounded-lg focus:outline-none">
                    <option>Read/Write Sandbox</option>
                    <option>Strict Read-Only</option>
                    <option>Audit Logging only</option>
                </select>
            </div>
            <div>
                <label class="text-text-muted uppercase text-[9px] font-bold block mb-1">Downstream Rate limit (Sec)</label>
                <input type="number" value="60" class="w-full bg-surface border border-border text-white py-1.5 px-3 rounded-lg focus:outline-none" />
            </div>
            <div class="space-y-1">
                <label class="text-text-muted uppercase text-[9px] font-bold block">Available Enpoints List:</label>
                <ul class="space-y-1">
                    ${tool.endpoints.map(e => `<li class="bg-custom-dark p-2 rounded border border-border/60 text-white font-bold select-all select-text">${e}</li>`).join('')}
                </ul>
            </div>
            <button onclick="saveToolParams('${tool.id}')" class="w-full py-2 bg-primary-bright text-bg font-headline font-bold rounded-lg mt-4 transition-colors">SAVE CONFIG</button>
        </div>
    `;
}
function saveToolParams(id) {
    closeGlobalDrawer();
    showToast('Tool configurations saved.', 'success');
}
function loadWorkflowTemplate(id) {
    selectedBuilderWorkflow = id;
    document.querySelectorAll('.wf-tpl-btn').forEach(btn => {
        if (btn.innerText.toLowerCase().includes(id.replace('wf_', ''))) {
            btn.classList.add('bg-primary-bright/10', 'text-primary-bright', 'border-primary-bright/20', 'font-semibold');
            btn.classList.remove('bg-surface', 'border-border', 'text-text-muted');
        } else {
            btn.classList.remove('bg-primary-bright/10', 'text-primary-bright', 'border-primary-bright/20', 'font-semibold');
            btn.classList.add('bg-surface', 'border-border', 'text-text-muted');
        }
    });
    let canvas = document.getElementById('builder-canvas');
    if (!canvas) return;
    canvas.innerHTML = '';
    let tpl = state.workflows.find(w => w.id === id);
    if (!tpl) return;
    let svgStr = `<svg class="w-full h-full" viewBox="0 0 540 220" id="builder-canvas-svg">`;
    for (let i = 0; i < tpl.nodes.length - 1; i++) {
        let startNode = tpl.nodes[i];
        let endNode = tpl.nodes[i+1];
        if (tpl.id === 'wf_multi' && startNode.type === 'Router') {
            svgStr += `
                <path d="M 220 135 L 300 75" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"></path>
                <path class="flow-line builder-link" id="bl-r-sql" d="M 220 135 L 300 75" fill="none" stroke="#a8e8ff" stroke-width="1.5"></path>
                <path d="M 220 135 L 300 195" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"></path>
                <path class="flow-line builder-link" id="bl-r-ret" d="M 220 135 L 300 195" fill="none" stroke="#a8e8ff" stroke-width="1.5"></path>
            `;
        } else if (tpl.id === 'wf_multi' && (startNode.name === 'Sql Genie Agent' || startNode.name === 'Retrieval Agent')) {
            svgStr += `
                <path d="M 380 75 L 460 135" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"></path>
                <path class="flow-line builder-link" id="bl-${startNode.name === 'Sql Genie Agent' ? 'sql' : 'ret'}-out" d="M 380 75 L 460 135" fill="none" stroke="#6af7ba" stroke-width="1.5"></path>
            `;
        } else {
            svgStr += `
                <path d="M ${startNode.x + 80} ${startNode.y + 25} H ${endNode.x}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"></path>
                <path class="flow-line builder-link" id="bl-${i}" d="M ${startNode.x + 80} ${startNode.y + 25} H ${endNode.x}" fill="none" stroke="#00d4ff" stroke-width="1.5"></path>
            `;
        }
    }
    tpl.nodes.forEach((n, index) => {
        let borderStroke = 'stroke-primary/30 hover:stroke-primary-bright';
        if (n.type === 'Trigger') borderStroke = 'stroke-secondary/30 hover:stroke-secondary';
        if (n.type === 'Output') borderStroke = 'stroke-tertiary/40 hover:stroke-tertiary';
        svgStr += `
            <g transform="translate(${n.x}, ${n.y})" class="cursor-pointer group builder-node-g" onclick="showBuilderNodeProperties('${id}', ${index})" id="bn-${index}">
                <rect class="fill-surface ${borderStroke}" width="80" height="50" rx="6" stroke-width="1"></rect>
                <text class="fill-white font-headline text-[9px] font-semibold" x="40" y="24" text-anchor="middle">${n.name}</text>
                <text class="fill-text-muted font-mono text-[7px]" x="40" y="36" text-anchor="middle">${n.type}</text>
            </g>
        `;
    });
    svgStr += `</svg>`;
    canvas.innerHTML = svgStr;
    document.getElementById('builder-properties-content').innerHTML = `
        <div class="text-center text-text-muted py-10 font-body text-xs">
            <span class="material-symbols-outlined text-3xl opacity-30 mb-2">click_to_shrink</span>
            <p>Select any node on the topology grid canvas to configure routing policies, security tokens, or threshold sliders.</p>
        </div>
    `;
}
function showBuilderNodeProperties(wfId, nodeIndex) {
    selectedBuilderNodeIndex = nodeIndex;
    let tpl = state.workflows.find(w => w.id === wfId);
    if (!tpl) return;
    let node = tpl.nodes[nodeIndex];
    document.querySelectorAll('.builder-node-g rect').forEach(r => r.classList.remove('stroke-primary-bright', 'stroke-secondary', 'stroke-tertiary'));
    let rect = document.querySelector(`#bn-${nodeIndex} rect`);
    if (rect) rect.classList.add('stroke-primary-bright');
    let content = document.getElementById('builder-properties-content');
    content.innerHTML = `
        <div class="space-y-4 font-mono text-xs">
            <div class="p-3 bg-surface border border-border rounded-lg space-y-1">
                <span class="text-text-muted text-[10px] uppercase">Node Identity:</span>
                <p class="text-white font-bold text-sm">${node.name}</p>
            </div>
            <div>
                <label class="block text-text-muted mb-1 text-[10px] uppercase font-bold">Scope Execution Mode</label>
                <select class="w-full bg-surface border border-border text-white py-1 px-2 rounded focus:outline-none">
                    <option>Sync (Blocking)</option>
                    <option>Async (Non-blocking)</option>
                </select>
            </div>
            <div>
                <label class="block text-text-muted mb-1 text-[10px] uppercase font-bold">Node Timeout limit</label>
                <input type="range" min="5" max="60" value="30" class="w-full accent-primary-bright" oninput="document.getElementById('node-timeout-val').innerText = this.value" />
                <span class="text-[9px] text-primary-bright">Value: <span id="node-timeout-val">30</span>s</span>
            </div>
            <div>
                <label class="block text-text-muted mb-1 text-[10px] uppercase font-bold">Output Validation Rule</label>
                <textarea class="w-full bg-surface border border-border rounded p-2 text-[10px] text-white" rows="2">validate_output_schema(rules=['no_pii'])</textarea>
            </div>
            <button onclick="saveBuilderProperties()" class="w-full py-2 bg-primary-bright text-bg font-headline font-bold rounded-lg transition-colors">UPDATE PARAMETERS</button>
        </div>
    `;
}
function saveBuilderProperties() {
    showToast('Node properties updated.', 'success');
}
function simulateWorkflowRun() {
    if (isSimulating) return;
    isSimulating = true;
    let tpl = state.workflows.find(w => w.id === selectedBuilderWorkflow);
    if (!tpl) return;
    let term = document.getElementById('builder-terminal');
    let statusEl = document.getElementById('builder-simulation-status');
    term.innerHTML = `<p class="text-tertiary-fixed">[System] Compilation completed. Launching flow tracing...</p>`;
    statusEl.innerText = 'EXECUTING...';
    statusEl.className = 'text-primary font-bold';
    let step = 0;
    function runStep() {
        if (step >= tpl.nodes.length) {
            statusEl.innerText = 'COMPLETED';
            statusEl.className = 'text-tertiary font-bold';
            term.innerHTML += `<p class="text-tertiary font-bold">[Success] Workflow trace successfully synthesized. End-to-end execution: ${tpl.nodes.length * 480}ms</p>`;
            isSimulating = false;
            document.querySelectorAll('.builder-node-g rect').forEach(r => {
                r.classList.remove('stroke-primary-bright', 'stroke-secondary', 'stroke-tertiary');
            });
            return;
        }
        let node = tpl.nodes[step];
        document.querySelectorAll('.builder-node-g rect').forEach((r, idx) => {
            if (idx === step) {
                r.style.fill = 'rgba(0, 212, 255, 0.2)';
            } else {
                r.style.fill = '';
            }
        });
        term.innerHTML += `<p class="text-white">&rarr; Running Node [${node.name}] - type: ${node.type} ... OK (latency: ${Math.floor(Math.random() * 200) + 150}ms)</p>`;
        term.scrollTop = term.scrollHeight;
        step++;
        setTimeout(runStep, 600);
    }
    runStep();
}
function exportWorkflowJSON() {
    let tpl = state.workflows.find(w => w.id === selectedBuilderWorkflow);
    if (!tpl) return;
    let dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tpl, null, 2));
    let dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `${tpl.id}_workflow_topology.json`);
    dlAnchorElem.click();
    showToast('Workflow JSON schema downloaded.', 'success');
}
function renderCatalogTreeView() {
    let tree = document.getElementById('catalog-tree-view');
    if (!tree) return;
    tree.innerHTML = '';
    state.catalog.tree.catalogs.forEach(cat => {
        let catDiv = document.createElement('div');
        catDiv.className = 'space-y-1';
        let schemaTreeStr = '';
        cat.schemas.forEach(sch => {
            let tableTreeStr = '';
            sch.tables.forEach(tbl => {
                let tblId = `${cat.name}.${sch.name}.${tbl.name}`;
                let isActive = tblId === state.catalog.selectedTable;
                let activeStyle = isActive ? 'text-primary-bright font-bold bg-primary-bright/5 border border-primary/20' : 'text-text-muted hover:text-white';
                tableTreeStr += `
                    <div onclick="selectCatalogTable('${tblId}')" class="pl-6 py-1 pr-2 rounded cursor-pointer flex items-center gap-1.5 ${activeStyle}">
                        <span class="material-symbols-outlined text-xs">grid_on</span>
                        <span>${tbl.name}</span>
                    </div>
                `;
            });
            schemaTreeStr += `
                <div class="pl-3 space-y-1">
                    <div class="flex items-center gap-1 cursor-pointer text-white py-1">
                        <span class="material-symbols-outlined text-xs">layers</span>
                        <span>${sch.name}</span>
                    </div>
                    <div class="space-y-0.5">${tableTreeStr}</div>
                </div>
            `;
        });
        catDiv.innerHTML = `
            <div class="flex items-center gap-1 cursor-pointer text-white font-bold py-1 border-b border-border/30">
                <span class="material-symbols-outlined text-xs">folder</span>
                <span>${cat.name}</span>
            </div>
            <div class="space-y-1 mt-1">${schemaTreeStr}</div>
        `;
        tree.appendChild(catDiv);
    });
}
function selectCatalogTable(tblId) {
    state.catalog.selectedTable = tblId;
    let parts = tblId.split('.');
    currentCatalog = parts[0];
    currentSchema = parts[1];
    currentTable = parts[2];
    renderCatalogTreeView();
    updateCatalogCenterPanel();
    document.getElementById('sql-editor').value = `SELECT * FROM ${tblId} LIMIT 10;`;
    document.getElementById('sql-results-container').classList.add('hidden');
}
function setCatalogCenterTab(tab) {
    state.catalog.centerTab = tab;
    document.querySelectorAll('.cat-tab-btn').forEach(btn => {
        if (btn.innerText.toLowerCase() === tab || (tab === 'schema' && btn.innerText.includes('Columns'))) {
            btn.classList.add('text-primary-bright', 'bg-primary-bright/10', 'font-bold');
            btn.classList.remove('text-text-muted');
        } else {
            btn.classList.remove('text-primary-bright', 'bg-primary-bright/10', 'font-bold');
            btn.classList.add('text-text-muted');
        }
    });
    updateCatalogCenterPanel();
}
function updateCatalogCenterPanel() {
    let content = document.getElementById('catalog-details-content');
    let summary = document.getElementById('catalog-object-summary');
    let header = document.getElementById('selected-table-header');
    if (!content || !summary || !header) return;
    header.innerText = state.catalog.selectedTable;
    let tblDetails = null;
    state.catalog.tree.catalogs.forEach(c => {
        c.schemas.forEach(s => {
            s.tables.forEach(t => {
                if (`${c.name}.${s.name}.${t.name}` === state.catalog.selectedTable) {
                    tblDetails = t;
                }
            });
        });
    });
    if (!tblDetails) return;
    summary.innerHTML = `
        <div class="flex justify-between">
            <span>Database Namespace:</span>
            <span class="text-white font-bold">${state.catalog.selectedTable}</span>
        </div>
        <div class="flex justify-between">
            <span>Approx Row count:</span>
            <span class="text-white font-bold">${tblDetails.rows}</span>
        </div>
        <div class="flex justify-between">
            <span>Data volume Size:</span>
            <span class="text-white font-bold">${tblDetails.size}</span>
        </div>
        <div class="flex justify-between">
            <span>Audit logs:</span>
            <span class="text-primary-bright font-bold">24 logged Access events</span>
        </div>
    `;
    if (state.catalog.centerTab === 'schema') {
        content.innerHTML = `
            <div class="space-y-4 font-mono text-[11px] select-text">
                <table class="w-full text-left">
                    <thead class="bg-surface text-text-muted text-[10px] uppercase border-b border-border">
                        <tr>
                            <th class="p-2">Column Name</th>
                            <th class="p-2">Type</th>
                            <th class="p-2">Nullable</th>
                            <th class="p-2">Data Masking Scope</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-border">
                        <tr>
                            <td class="p-2 text-white font-bold">id</td>
                            <td class="p-2 text-primary">STRING</td>
                            <td class="p-2 text-text-muted">false</td>
                            <td class="p-2"><span class="text-text-muted">None</span></td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white font-bold">customer_id</td>
                            <td class="p-2 text-primary">STRING</td>
                            <td class="p-2 text-text-muted">false</td>
                            <td class="p-2"><span class="text-secondary font-bold">MASK_SHA256</span></td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white font-bold">amount</td>
                            <td class="p-2 text-primary">DOUBLE</td>
                            <td class="p-2 text-text-muted">true</td>
                            <td class="p-2"><span class="text-text-muted">None</span></td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white font-bold">timestamp</td>
                            <td class="p-2 text-primary">TIMESTAMP</td>
                            <td class="p-2 text-text-muted">false</td>
                            <td class="p-2"><span class="text-text-muted">None</span></td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white font-bold">category</td>
                            <td class="p-2 text-primary">STRING</td>
                            <td class="p-2 text-text-muted">true</td>
                            <td class="p-2"><span class="text-text-muted">None</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    } else if (state.catalog.centerTab === 'lineage') {
        content.innerHTML = `
            <div class="h-full flex items-center justify-center p-4 bg-custom-dark/40 rounded-xl select-none">
                <svg class="w-full h-48" viewBox="0 0 400 120">
                    <!-- Nodes -->
                    <g transform="translate(40, 45)">
                        <rect class="fill-surface stroke-primary/30" width="90" height="30" rx="4"></rect>
                        <text class="fill-white font-mono text-[8px]" x="45" y="18" text-anchor="middle">raw.sales.logs</text>
                    </g>
                    <g transform="translate(160, 45)">
                        <rect class="fill-surface stroke-primary-bright" width="100" height="30" rx="4"></rect>
                        <text class="fill-primary-bright font-mono text-[8px] font-bold" x="50" y="18" text-anchor="middle">${state.catalog.selectedTable}</text>
                    </g>
                    <g transform="translate(290, 15)">
                        <rect class="fill-surface stroke-primary/30" width="90" height="30" rx="4"></rect>
                        <text class="fill-white font-mono text-[8px]" x="45" y="18" text-anchor="middle">reports.daily_sales</text>
                    </g>
                    <g transform="translate(290, 75)">
                        <rect class="fill-surface stroke-primary/30" width="90" height="30" rx="4"></rect>
                        <text class="fill-white font-mono text-[8px]" x="45" y="18" text-anchor="middle">dev.ml.embeddings</text>
                    </g>
                    <!-- Arrows -->
                    <path d="M 130 60 H 160" fill="none" stroke="#00d4ff" stroke-width="1.5" marker-end="url(#arrow)"></path>
                    <path d="M 260 60 L 290 30" fill="none" stroke="#6af7ba" stroke-width="1.5"></path>
                    <path d="M 260 60 L 290 90" fill="none" stroke="#6af7ba" stroke-width="1.5"></path>
                </svg>
            </div>
        `;
    } else if (state.catalog.centerTab === 'permissions') {
        content.innerHTML = `
            <div class="space-y-4 font-mono text-xs">
                <table class="w-full text-left">
                    <thead class="bg-surface text-text-muted text-[10px] uppercase border-b border-border">
                        <tr>
                            <th class="p-2">Granted Role</th>
                            <th class="p-2">Privilege</th>
                            <th class="p-2">Type</th>
                            <th class="p-2">Grantee</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-border text-[11px] text-text-muted">
                        <tr>
                            <td class="p-2 text-white">System Admin</td>
                            <td class="p-2"><span class="text-tertiary">ALL PRIVILEGES</span></td>
                            <td class="p-2">GLOBAL</td>
                            <td class="p-2">admin_group</td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white">Developer Operator</td>
                            <td class="p-2"><span class="text-white">SELECT, MODIFY</span></td>
                            <td class="p-2">TABLE</td>
                            <td class="p-2">dev_user_03</td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white">Data Analyst</td>
                            <td class="p-2"><span class="text-white">SELECT</span></td>
                            <td class="p-2">TABLE</td>
                            <td class="p-2">readonly_analyst</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    } else if (state.catalog.centerTab === 'sample') {
        content.innerHTML = `
            <div class="overflow-x-auto font-mono text-[10px] text-text-muted select-text">
                <table class="w-full text-left">
                    <thead class="bg-surface text-[9px] uppercase border-b border-border">
                        <tr>
                            <th class="p-2">id</th>
                            <th class="p-2">customer_id</th>
                            <th class="p-2 text-right">amount</th>
                            <th class="p-2">timestamp</th>
                            <th class="p-2">category</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-border">
                        <tr>
                            <td class="p-2 text-white font-bold">TX_901a88</td>
                            <td class="p-2">***_SHA256_***</td>
                            <td class="p-2 text-right text-primary-bright">$124.50</td>
                            <td class="p-2">12:14:02</td>
                            <td class="p-2 text-white">electronics</td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white font-bold">TX_901a89</td>
                            <td class="p-2">***_SHA256_***</td>
                            <td class="p-2 text-right text-primary-bright">$18.99</td>
                            <td class="p-2">12:15:30</td>
                            <td class="p-2 text-white">apparel</td>
                        </tr>
                        <tr>
                            <td class="p-2 text-white font-bold">TX_901a90</td>
                            <td class="p-2">***_SHA256_***</td>
                            <td class="p-2 text-right text-primary-bright">$350.00</td>
                            <td class="p-2">12:17:11</td>
                            <td class="p-2 text-white">furniture</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }
}
function runSQLQuery() {
    let query = document.getElementById('sql-editor').value.trim();
    let resultsBox = document.getElementById('sql-results-container');
    let tableBox = document.getElementById('sql-results-table-box');
    let executionTime = document.getElementById('sql-execution-time');
    if (!query) return;
    resultsBox.classList.remove('hidden');
    tableBox.innerHTML = `
        <div class="p-8 flex items-center justify-center gap-3 font-mono text-xs text-text-muted">
            <span class="material-symbols-outlined text-primary-bright animate-spin text-lg">sync</span>
            EXECUTING SPARK ENGINE PIPELINE...
        </div>
    `;
    setTimeout(() => {
        executionTime.innerText = `0.18s execution time`;
        tableBox.innerHTML = `
            <table class="w-full text-left font-mono text-[10px] text-text-muted border-t border-border">
                <thead class="bg-surface text-[9px] uppercase border-b border-border">
                    <tr>
                        <th class="p-2">transaction_id</th>
                        <th class="p-2">customer_hash</th>
                        <th class="p-2 text-right">amount_usd</th>
                        <th class="p-2">category</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-border">
                    <tr>
                        <td class="p-2 text-white font-bold">TX_0012a</td>
                        <td class="p-2 text-primary-bright">8f3b14...</td>
                        <td class="p-2 text-right text-white">$45.00</td>
                        <td class="p-2">subscription</td>
                    </tr>
                    <tr>
                        <td class="p-2 text-white font-bold">TX_0012b</td>
                        <td class="p-2 text-primary-bright">ac9210...</td>
                        <td class="p-2 text-right text-white">$124.50</td>
                        <td class="p-2">electronics</td>
                    </tr>
                    <tr>
                        <td class="p-2 text-white font-bold">TX_0012c</td>
                        <td class="p-2 text-primary-bright">b5b210...</td>
                        <td class="p-2 text-right text-white">$9.99</td>
                        <td class="p-2">cloud_credits</td>
                    </tr>
                </tbody>
            </table>
        `;
        showToast('SQL Execution query completed.', 'success');
    }, 1200);
}
function loadQueryHistory() {
    let drop = document.getElementById('query-history-dropdown');
    let editor = document.getElementById('sql-editor');
    let selectedOpt = drop.options[drop.selectedIndex].text;
    editor.value = selectedOpt;
}
function focusSQLPanel() {
    document.getElementById('sql-execution-panel').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('sql-editor').focus();
}
function openGenieChatDrawer() {
    let drawer = document.getElementById('global-drawer');
    let title = document.getElementById('drawer-title');
    let subtitle = document.getElementById('drawer-subtitle');
    let content = document.getElementById('drawer-content');
    title.innerText = 'Ask Genie SQL Agent';
    subtitle.innerText = 'Natural Language to Spark SQL';
    drawer.classList.remove('translate-x-full');
    content.innerHTML = `
        <div class="flex flex-col h-full font-body text-xs">
            <p class="text-text-muted leading-relaxed font-mono text-[10px] mb-4">Databricks Genie agent translates your question into optimized SQL query syntax validated against current Unity Catalog schemas.</p>
            <div class="flex-1 overflow-y-auto space-y-4 pr-1 max-h-[300px] mb-4" id="genie-chat-box">
                <div class="p-3 bg-surface border border-border rounded-lg text-white font-mono text-[11px] leading-relaxed">
                    <strong class="text-primary block mb-1">Genie SQL:</strong>
                    Hi operator! Ask me anything about the catalog table <strong class="text-white">${state.catalog.selectedTable}</strong>.
                </div>
            </div>
            <div class="space-y-2 mt-auto">
                <textarea id="genie-query-input" rows="3" placeholder="e.g. show me the top 3 product categories by gross transactions this week..." class="w-full bg-custom-dark border border-border rounded-lg text-white p-2.5 focus:outline-none focus:border-primary-bright font-mono text-[11px]"></textarea>
                <button onclick="askGenieAgent()" class="w-full py-2 bg-primary-bright text-bg font-headline font-bold rounded-lg transition-colors">GENERATE SQL QUERY</button>
            </div>
        </div>
    `;
}
function askGenieAgent() {
    let input = document.getElementById('genie-query-input');
    let chat = document.getElementById('genie-chat-box');
    if (!input.value.trim()) return;
    let userText = input.value.trim();
    input.value = '';
    let userMsg = document.createElement('div');
    userMsg.className = 'p-2 bg-surface-high/50 rounded border border-border text-[11px] font-mono text-white text-right leading-relaxed select-text';
    userMsg.innerHTML = `<strong class="text-secondary block mb-1">admin_01:</strong> ${userText}`;
    chat.appendChild(userMsg);
    chat.scrollTop = chat.scrollHeight;
    let loadingMsg = document.createElement('div');
    loadingMsg.className = 'p-3 bg-surface border border-border rounded text-[11px] font-mono text-text-muted animate-pulse';
    loadingMsg.innerText = 'Genie parsing intent ...';
    chat.appendChild(loadingMsg);
    chat.scrollTop = chat.scrollHeight;
    setTimeout(() => {
        loadingMsg.remove();
        let responseMsg = document.createElement('div');
        responseMsg.className = 'p-3 bg-surface border border-border rounded text-[11px] font-mono space-y-2 select-text leading-relaxed';
        responseMsg.innerHTML = `
            <strong class="text-primary block">Genie SQL:</strong>
            <p class="text-white">Here is the optimized SQL query generated:</p>
            <pre class="bg-custom-dark p-2 border border-border rounded text-[10px] text-primary-bright select-all font-mono">SELECT category, SUM(amount) AS gross_sales
FROM ${state.catalog.selectedTable}
GROUP BY 1
ORDER BY gross_sales DESC
LIMIT 3;</pre>
            <button onclick="applyGenieQuery()" class="px-3 py-1 bg-primary text-bg font-headline font-bold text-[10px] rounded hover:bg-primary-bright">Load to Editor</button>
        `;
        chat.appendChild(responseMsg);
        chat.scrollTop = chat.scrollHeight;
    }, 1500);
}
function applyGenieQuery() {
    let query = `SELECT category, SUM(amount) AS gross_sales \nFROM ${state.catalog.selectedTable} \nGROUP BY 1 \nORDER BY gross_sales DESC \nLIMIT 3;`;
    document.getElementById('sql-editor').value = query;
    closeGlobalDrawer();
    focusSQLPanel();
    showToast('SQL loaded from Genie AI agent.', 'info');
}
function openDeltaSharingModal() {
    let modal = document.getElementById('delta-sharing-modal');
    let card = document.getElementById('delta-modal-card');
    document.getElementById('delta-sharing-target').innerText = state.catalog.selectedTable;
    modal.classList.remove('opacity-0', 'pointer-events-none');
    card.classList.remove('scale-95');
}
function closeDeltaSharingModal() {
    let modal = document.getElementById('delta-sharing-modal');
    let card = document.getElementById('delta-modal-card');
    modal.classList.add('opacity-0', 'pointer-events-none');
    card.classList.add('scale-95');
}
function triggerDeltaDownload() {
    closeDeltaSharingModal();
    showToast('Recipient credentials compiled. Initiating Delta Token download...', 'success');
}
function openAuditLogExplorer() {
    window.location.hash = '#/governance';
    setTimeout(() => {
        setGovernanceTab('audit');
    }, 100);
}
function setGovernanceTab(tab) {
    state.governance.activeTab = tab;
    document.querySelectorAll('.gov-tab-btn').forEach(btn => {
        if (btn.innerText.toLowerCase().replace(/\s+/g, '') === tab || (tab === 'access' && btn.innerText.includes('ACCESS'))) {
            btn.classList.add('border-primary-bright', 'text-primary-bright', 'font-bold');
            btn.classList.remove('border-transparent', 'text-text-muted');
        } else {
            btn.classList.remove('border-primary-bright', 'text-primary-bright', 'font-bold');
            btn.classList.add('border-transparent', 'text-text-muted');
        }
    });
    document.querySelectorAll('.gov-tab-content').forEach(box => {
        if (box.id === `gov-tab-content-${tab}`) {
            box.classList.remove('hidden');
        } else {
            box.classList.add('hidden');
        }
    });
}
function renderAuditLogs() {
    let tbody = document.getElementById('governance-audit-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    let severity = document.getElementById('audit-severity-select').value;
    let search = document.getElementById('audit-log-search').value.toLowerCase().trim();
    let filtered = state.governance.auditLogs.filter(log => {
        if (severity !== 'ALL' && log.severity !== severity) return false;
        if (search) {
            return log.user.toLowerCase().includes(search) || log.resource.toLowerCase().includes(search);
        }
        return true;
    });
    filtered.forEach(log => {
        let badgeClass = 'text-primary';
        if (log.severity === 'WARNING') badgeClass = 'text-secondary font-bold';
        if (log.severity === 'CRITICAL') badgeClass = 'text-error font-bold';
        let tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-high/20 border-b border-border/50 select-text';
        tr.innerHTML = `
            <td class="p-3 text-white font-bold">${log.user}</td>
            <td class="p-3">${log.action}</td>
            <td class="p-3 text-white">${log.resource}</td>
            <td class="p-3">${log.timestamp}</td>
            <td class="p-3">${log.ip}</td>
            <td class="p-3 text-center"><span class="${badgeClass}">${log.severity}</span></td>
        `;
        tbody.appendChild(tr);
    });
}
function renderPolicies() {
    let grid = document.getElementById('policies-grid');
    if (!grid) return;
    grid.innerHTML = '';
    state.governance.policies.forEach(p => {
        let card = document.createElement('div');
        card.className = 'glass-panel p-4 rounded-xl flex flex-col justify-between space-y-4';
        card.innerHTML = `
            <div class="space-y-2">
                <div class="flex justify-between items-start">
                    <span class="px-2 py-0.5 border border-border text-text-muted text-[9px] font-mono rounded uppercase">${p.scope}</span>
                    <!-- Enable toggle -->
                    <label class="relative inline-flex items-center cursor-pointer select-none">
                        <input type="checkbox" ${p.enabled ? 'checked' : ''} onchange="togglePolicyState('${p.id}')" class="sr-only peer" />
                        <div class="w-8 h-4.5 bg-surface border border-border rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-border after:border after:rounded-full after:h-2.5 after:w-2.5 after:transition-all peer-checked:bg-primary-bright"></div>
                    </label>
                </div>
                <h4 class="font-headline font-bold text-white text-sm">${p.name}</h4>
                <p class="text-xs text-text-muted leading-relaxed font-body">${p.desc}</p>
            </div>
            <span class="text-[10px] font-mono ${p.enabled ? 'text-tertiary' : 'text-text-muted'} font-semibold uppercase">Status: ${p.enabled ? 'Active Governance' : 'Disabled'}</span>
        `;
        grid.appendChild(card);
    });
}
function togglePolicyState(id) {
    let policy = state.governance.policies.find(p => p.id === id);
    if (!policy) return;
    policy.enabled = !policy.enabled;
    showToast(`Policy '${policy.name}' toggled.`, 'info');
    renderPolicies();
}
function simulateCSVExport() {
    let csvContent = "data:text/csv;charset=utf-8,User,Action,Resource,Timestamp,IP Address,Severity\n";
    state.governance.auditLogs.forEach(log => {
        csvContent += `${log.user},${log.action},${log.resource},${log.timestamp},${log.ip},${log.severity}\n`;
    });
    let encodedUri = encodeURI(csvContent);
    let link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "mcp_governance_audit_logs.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Audit trail CSV exported.', 'success');
}
function triggerAnalyticsAnimations() {
    let paths = ['uc-volume-path', 'vs-volume-path', 'genie-volume-path'];
    paths.forEach(id => {
        let path = document.getElementById(id);
        if (!path) return;
        let length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        setTimeout(() => {
            path.style.strokeDashoffset = '0';
            path.style.transition = 'stroke-dashoffset 2s ease-in-out';
        }, 100);
    });
    let errorPath = document.querySelector('#error-rate-chart-svg path[fill="none"]');
    let errorArea = document.querySelector('#error-rate-chart-svg path[fill="url(#error-gradient)"]');
    if (errorPath) {
        let len = errorPath.getTotalLength();
        errorPath.style.strokeDasharray = len;
        errorPath.style.strokeDashoffset = len;
        errorArea.style.opacity = '0';
        setTimeout(() => {
            errorPath.style.strokeDashoffset = '0';
            errorPath.style.transition = 'stroke-dashoffset 1.8s ease-in-out';
            errorArea.style.opacity = '1';
            errorArea.style.transition = 'opacity 1.8s ease-in-out';
        }, 150);
    }
    let hitGauge = document.getElementById('analytics-hitrate-gauge');
    if (hitGauge) {
        hitGauge.style.strokeDasharray = '251.2';
        hitGauge.style.strokeDashoffset = '251.2';
        setTimeout(() => {
            hitGauge.style.strokeDashoffset = '0.5';
            hitGauge.style.transition = 'stroke-dashoffset 1.5s ease-in-out';
        }, 200);
    }
    renderTopQueriesTable();
}
function setAnalyticsRange(range) {
    document.querySelectorAll('.analytics-range-btn').forEach(btn => {
        if (btn.innerText === range) {
            btn.classList.add('bg-primary-bright/10', 'text-primary-bright', 'font-bold');
            btn.classList.remove('text-text-muted');
        } else {
            btn.classList.remove('bg-primary-bright/10', 'text-primary-bright', 'font-bold');
            btn.classList.add('text-text-muted');
        }
    });
    showToast(`Observability timeline updated to: ${range}`, 'info');
}
function renderTopQueriesTable() {
    let tbody = document.getElementById('top-queries-tbody');
    if (!tbody) return;
    tbody.innerHTML = `
        <tr class="border-b border-border/50">
            <td class="p-3 text-white font-bold font-body">Calculate total monthly transactions from sales database</td>
            <td class="p-3"><span class="px-1.5 py-0.5 bg-surface rounded border border-border">Genie SQL Agent</span></td>
            <td class="p-3 text-right text-primary-bright font-bold">750ms</td>
            <td class="p-3 text-right">4,096</td>
            <td class="p-3 text-center"><span class="text-tertiary">SUCCESS</span></td>
        </tr>
        <tr class="border-b border-border/50">
            <td class="p-3 text-white font-bold font-body">Retrieve embedding vectors matching cluster query transactions</td>
            <td class="p-3"><span class="px-1.5 py-0.5 bg-surface rounded border border-border">Vector Search</span></td>
            <td class="p-3 text-right text-primary-bright font-bold">280ms</td>
            <td class="p-3 text-right">2,048</td>
            <td class="p-3 text-center"><span class="text-tertiary">SUCCESS</span></td>
        </tr>
        <tr class="border-b border-border/50">
            <td class="p-3 text-white font-bold font-body">Fetch system logs for third-party connector API</td>
            <td class="p-3"><span class="px-1.5 py-0.5 bg-surface rounded border border-border">External API</span></td>
            <td class="p-3 text-right text-primary-bright font-bold">1,820ms</td>
            <td class="p-3 text-right">512</td>
            <td class="p-3 text-center"><span class="text-error font-bold">TIMEOUT_RETRY</span></td>
        </tr>
    `;
}
function setSettingsTab(tab) {
    settingsSubTab = tab;
    document.querySelectorAll('.settings-tab-btn').forEach(btn => {
        if (btn.innerText.toLowerCase().replace(/\s+/g, '').includes(tab)) {
            btn.classList.add('text-primary-bright', 'bg-primary-bright/10', 'font-bold');
            btn.classList.remove('text-text-muted');
        } else {
            btn.classList.remove('text-primary-bright', 'bg-primary-bright/10', 'font-bold');
            btn.classList.add('text-text-muted');
        }
    });
    renderSettingsBox();
}
function saveGeneralSettings() {
    const keyInput = document.getElementById('openai-api-key-input');
    if (keyInput && keyInput.value) {
        localStorage.setItem('openai_api_key', keyInput.value);
    }
    showToast('Platform preferences and API keys updated.', 'success');
}

function renderSettingsBox() {
    let box = document.getElementById('settings-content-box');
    if (!box) return;
    if (settingsSubTab === 'general') {
        const savedKey = localStorage.getItem('openai_api_key') || '';
        box.innerHTML = `
            <div class="space-y-5 text-xs font-mono">
                <h3 class="font-headline font-bold text-white text-base border-b border-border pb-2">GENERAL PLATFORM PREFERENCES</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-text-muted font-bold mb-1.5 uppercase">AgentOS Organization Name</label>
                        <input type="text" value="Databricks Enterprise Operations" class="w-full bg-surface border border-border text-white px-3 py-2 rounded-lg" />
                    </div>
                    <div>
                        <label class="block text-text-muted font-bold mb-1.5 uppercase text-primary-bright">OpenAI API Key (For Agent Chat)</label>
                        <input type="password" id="openai-api-key-input" placeholder="sk-..." value="${savedKey}" class="w-full bg-surface border border-primary-bright/50 text-white px-3 py-2 rounded-lg focus:outline-none focus:border-primary-bright" />
                    </div>
                    <div>
                        <label class="block text-text-muted font-bold mb-1.5 uppercase">Primary Timezone Setting</label>
                        <select class="w-full bg-surface border border-border text-white px-3 py-2 rounded-lg">
                            <option>UTC (Coordinated Universal Time)</option>
                            <option>America/New_York (EST)</option>
                            <option>Europe/London (GMT)</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="block text-text-muted font-bold mb-1.5 uppercase font-mono">Sandbox Language compilation</label>
                    <div class="flex gap-4">
                        <label class="flex items-center gap-2 cursor-pointer text-white font-bold">
                            <input type="radio" name="lang" checked class="bg-surface border-border text-primary" />
                            Python (Native PySpark)
                        </label>
                        <label class="flex items-center gap-2 cursor-pointer text-white font-bold">
                            <input type="radio" name="lang" class="bg-surface border-border text-primary" />
                            Scala (Spark JVM)
                        </label>
                    </div>
                </div>
                <button onclick="saveGeneralSettings()" class="px-5 py-2 bg-primary-bright hover:bg-primary-bright/80 text-bg font-headline font-bold rounded-lg transition-all">SAVE SETTINGS</button>
            </div>
        `;
    } else if (settingsSubTab === 'apikeys') {
        box.innerHTML = `
            <div class="space-y-5 text-xs font-mono">
                <div class="flex justify-between items-center border-b border-border pb-2">
                    <h3 class="font-headline font-bold text-white text-base">API CLIENT TOKENS</h3>
                    <button onclick="generateApiKeyModal()" class="px-3 py-1.5 bg-primary-bright text-bg font-headline font-bold rounded hover:bg-primary-bright/80">GENERATE KEY</button>
                </div>
                <table class="w-full text-left">
                    <thead class="bg-surface text-text-muted text-[10px] uppercase border-b border-border">
                        <tr>
                            <th class="p-2">Token Name</th>
                            <th class="p-2">Prefix Key</th>
                            <th class="p-2">Created</th>
                            <th class="p-2">Last Used</th>
                            <th class="p-2">Scope</th>
                            <th class="p-2 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-border text-text-muted" id="api-keys-tbody">
                        ${state.settings.apiKeys.map(k => `
                            <tr>
                                <td class="p-2 text-white font-bold">${k.name}</td>
                                <td class="p-2">${k.prefix}</td>
                                <td class="p-2">${k.created}</td>
                                <td class="p-2">${k.lastUsed}</td>
                                <td class="p-2"><span class="px-1.5 py-0.5 bg-surface border border-border rounded text-[10px] text-white font-bold">${k.scope}</span></td>
                                <td class="p-2 text-center">
                                    <button onclick="revokeApiKey('${k.prefix}')" class="text-error hover:underline text-[10px] font-bold">REVOKE</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    } else if (settingsSubTab === 'integrations') {
        box.innerHTML = `
            <div class="space-y-5 text-xs font-mono">
                <h3 class="font-headline font-bold text-white text-base border-b border-border pb-2">DATABRICKS & PARTNER PLUGINS</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="glass-panel p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <span class="text-white font-bold block">Databricks Unity Connection</span>
                            <span class="text-[10px] text-tertiary font-bold uppercase">Connected</span>
                        </div>
                        <button onclick="showToast('Databricks parameters verified.', 'success')" class="px-3 py-1 bg-surface-high border border-border rounded hover:bg-surface text-[10px] font-bold">VERIFY</button>
                    </div>
                    <div class="glass-panel p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <span class="text-white font-bold block">Pinecone Index Search</span>
                            <span class="text-[10px] text-tertiary font-bold uppercase">Connected</span>
                        </div>
                        <button onclick="showToast('Pinecone schema online.', 'success')" class="px-3 py-1 bg-surface-high border border-border rounded hover:bg-surface text-[10px] font-bold">VERIFY</button>
                    </div>
                    <div class="glass-panel p-4 rounded-xl flex items-center justify-between opacity-60">
                        <div>
                            <span class="text-white font-bold block">Slack Webhook Messenger</span>
                            <span class="text-[10px] text-text-muted font-bold uppercase">Disconnected</span>
                        </div>
                        <button onclick="showToast('Webhook integration enabled.', 'success')" class="px-3 py-1 bg-primary-bright text-bg rounded font-bold hover:bg-primary-bright/80 text-[10px]">CONNECT</button>
                    </div>
                    <div class="glass-panel p-4 rounded-xl flex items-center justify-between opacity-60">
                        <div>
                            <span class="text-white font-bold block">PagerDuty Incident Router</span>
                            <span class="text-[10px] text-text-muted font-bold uppercase">Disconnected</span>
                        </div>
                        <button onclick="showToast('PagerDuty alert system linked.', 'success')" class="px-3 py-1 bg-primary-bright text-bg rounded font-bold hover:bg-primary-bright/80 text-[10px]">CONNECT</button>
                    </div>
                </div>
            </div>
        `;
    } else if (settingsSubTab === 'notifications') {
        box.innerHTML = `
            <div class="space-y-5 text-xs font-mono">
                <h3 class="font-headline font-bold text-white text-base border-b border-border pb-2">WEBHOOK DISPATCH ENDPOINT</h3>
                <div class="space-y-4">
                    <div>
                        <label class="block text-text-muted font-bold mb-1.5 uppercase">INCIDENT WEBHOOK ROUTER URL</label>
                        <input type="url" value="https://hooks.slack.com/services/T000/B000/XXXX" class="w-full bg-surface border border-border text-white px-3 py-2 rounded-lg text-primary focus:outline-none" />
                    </div>
                    <div class="space-y-2">
                        <span class="text-text-muted font-bold block uppercase text-[10px]">ALERT SEVERITY NOTIFY FLAGS</span>
                        <div class="space-y-1.5 pl-2 font-mono">
                            <label class="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked class="rounded bg-surface border-border text-primary" />
                                Critical System Failures
                            </label>
                            <label class="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked class="rounded bg-surface border-border text-primary" />
                                Access policy breaches (PII alerts)
                            </label>
                            <label class="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" class="rounded bg-surface border-border text-primary" />
                                Tool registry update notices
                            </label>
                        </div>
                    </div>
                </div>
                <button onclick="showToast('Webhook alert preferences saved.', 'success')" class="px-5 py-2 bg-primary-bright hover:bg-primary-bright/80 text-bg font-headline font-bold rounded-lg transition-all">SAVE WEBHOOKS</button>
            </div>
        `;
    } else if (settingsSubTab === 'danger') {
        box.innerHTML = `
            <div class="space-y-5 text-xs font-mono border border-error/50 p-5 rounded-xl bg-error/5">
                <h3 class="font-headline font-bold text-error text-base border-b border-error/20 pb-2">DANGER ZONE WARNING</h3>
                <p class="text-text-muted leading-relaxed font-body">The following settings represent destructive system actions. Modifying these settings will wipe all database cache state representations, reset registered tools, and clean logs.</p>
                <div class="flex flex-col md:flex-row justify-between gap-4 items-start md:items-center p-4 bg-surface rounded-xl border border-border">
                    <div>
                        <span class="text-white font-bold block">Wipe Platform Cache Registry</span>
                        <span class="text-[10px] text-text-muted">Restore dashboard layout back to initial cold launch statistics.</span>
                    </div>
                    <button onclick="openDangerModal()" class="px-4 py-2 bg-error text-bg hover:bg-error/80 font-headline font-bold rounded-lg transition-all">RESET DATABASE</button>
                </div>
            </div>
        `;
    }
}
function generateApiKeyModal() {
    let keyName = prompt("Enter a description name for this API Key:");
    if (!keyName) return;
    let randToken = 'agentos_sk_live_' + Math.random().toString(36).substring(2, 8) + '...';
    let newKey = {
        name: keyName,
        prefix: randToken,
        created: new Date().toISOString().split('T')[0],
        lastUsed: 'Never',
        scope: 'Full Orchestration'
    };
    state.settings.apiKeys.push(newKey);
    renderSettingsBox();
    showToast('New secure API key compiled. Keep safe.', 'success');
}
function revokeApiKey(prefix) {
    state.settings.apiKeys = state.settings.apiKeys.filter(k => k.prefix !== prefix);
    renderSettingsBox();
    showToast('API access key revoked.', 'error');
}
function openDangerModal() {
    let modal = document.getElementById('danger-confirm-modal');
    let card = document.getElementById('danger-modal-card');
    modal.classList.remove('opacity-0', 'pointer-events-none');
    card.classList.remove('scale-95');
}
function closeDangerModal() {
    let modal = document.getElementById('danger-confirm-modal');
    let card = document.getElementById('danger-modal-card');
    modal.classList.add('opacity-0', 'pointer-events-none');
    card.classList.add('scale-95');
}
function wipeSystemState() {
    closeDangerModal();
    showToast('State database cleared. Re-initializing server metrics...', 'info');
    setTimeout(() => {
        window.location.reload();
    }, 1500);
}
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeDeployModal();
        closeGlobalDrawer();
        closeDeltaSharingModal();
        closeDangerModal();
        closeRegisterToolDrawer();
    }
});
let lastRenderedLogCount = 0;
function renderDashboardLogs() {
    const feed = document.getElementById('dashboard-log-feed');
    if (!feed) return;
    if (feed.children.length === 0 || lastRenderedLogCount > state.logs.length) {
feed.innerHTML = '';
lastRenderedLogCount = 0;
    }
    const filtered = state.logs.filter(l => {
if (logFilter === 'ALL') return true;
return l.status === logFilter;
    });
    if (lastRenderedLogCount >= filtered.length) return;
    const fragment = document.createDocumentFragment();
    const newLogs = filtered.slice(lastRenderedLogCount);
    newLogs.forEach(log => {
const row = document.createElement('div');
row.className = 'text-xs font-mono py-1 border-b border-border/30 flex items-start gap-3 log-fade-in';
let statusColor = 'text-tertiary';
if (log.status === 'ERROR') statusColor = 'text-error font-bold';
if (log.status === 'DEGRADED') statusColor = 'text-secondary';
if (log.status === 'WARN') statusColor = 'text-secondary';
row.innerHTML = `
    <div class="flex-1 min-w-0">
        <span class="text-text-muted/65 font-mono">[${log.time}]</span>
        <span class="text-primary font-bold">${log.agent}</span>
        <span class="text-text-muted">&rarr;</span>
        <span class="text-white">${log.action}</span>
    </div>
    <span class="${statusColor}">${log.status}</span>
`;
fragment.appendChild(row);
    });
    if (feed.lastElementChild) {
const lastAction = feed.lastElementChild.querySelector('.text-white');
if (lastAction) lastAction.classList.remove('log-cursor');
    }
    feed.appendChild(fragment);
    lastRenderedLogCount = filtered.length;
    if (feed.lastElementChild) {
const lastAction = feed.lastElementChild.querySelector('.text-white');
if (lastAction) lastAction.classList.add('log-cursor');
    }
    feed.scrollTop = feed.scrollHeight;
}
let lastLogWasSuccess = false;
let lastLogAgent = '';
function generateFakeLog() {
    const actionsPool = [
{ action: 'list_catalogs', tools: 'UnityCatalog' },
{ action: 'similarity_search', tools: 'VectorSearch' },
{ action: 'explain_query', tools: 'Genie' },
{ action: 'run_graph', tools: 'LangGraph' },
{ action: 'upsert_vectors', tools: 'VectorSearch' },
{ action: 'execute_query', tools: 'Genie' }
    ];
    let actionObj = actionsPool[Math.floor(Math.random() * actionsPool.length)];
    let statusPool = ['SUCCESS', 'SUCCESS', 'SUCCESS', 'SUCCESS', 'WARN', 'ERROR', 'DEGRADED'];
    let status = statusPool[Math.floor(Math.random() * statusPool.length)];
    let agent = state.agents[Math.floor(Math.random() * state.agents.length)];
    if (lastLogWasSuccess && Math.random() > 0.3) {
agent = state.agents.find(a => a.name === lastLogAgent) || agent;
actionObj = { action: 'invoke_tool', tools: 'ToolRegistry' };
status = 'SUCCESS';
lastLogWasSuccess = false;
    } else {
if (actionObj.action === 'run_graph') {
    statusPool = ['SUCCESS', 'SUCCESS', 'DEGRADED', 'ERROR'];
    status = statusPool[Math.floor(Math.random() * statusPool.length)];
}
if (status === 'SUCCESS' && actionObj.action !== 'invoke_tool') {
    lastLogWasSuccess = true;
    lastLogAgent = agent.name;
} else {
    lastLogWasSuccess = false;
}
    }
    const now = new Date();
    const newLog = {
id: 'log_' + Date.now(),
time: now.toISOString().split('T')[1].substring(0, 12),
agent: agent.name,
action: `[${actionObj.tools}] ${actionObj.action}`,
status: status
    };
    state.logs.push(newLog);
    if (state.logs.length > 300) {
state.logs.shift(); // Keep more logs in state, but only render some
lastRenderedLogCount--;
    }
    if (status === 'ERROR') {
addNotification(`System error during ${actionObj.action} on ${agent.name}`, 'error');
const header = document.querySelector('#page-dashboard .col-span-12.lg\\:col-span-4 .glass-panel');
if (header) {
    header.classList.add('error-flash-header');
    setTimeout(() => header.classList.remove('error-flash-header'), 1500);
}
    }
    renderDashboardLogs();
    state.kpis.toolCalls = Math.min(1500, state.kpis.toolCalls + Math.floor(Math.random() * 5) - 2);
    const callsEl = document.getElementById('kpi-calls');
    if (callsEl) callsEl.innerText = state.kpis.toolCalls;
}
window.addEventListener('load', () => {
    setTimeout(() => {
if (!window.intervals) window.intervals = {};
window.intervals.toolChart = setInterval(() => {
    const chartPaths = document.querySelectorAll('#analytics-chart path');
    chartPaths.forEach(p => {
        p.classList.add('scrolling-chart');
        setTimeout(() => {
            p.style.transition = 'none';
            p.classList.remove('scrolling-chart');
            void p.offsetWidth;
            p.style.transition = 'stroke-dashoffset 2s ease-out';
        }, 500);
    });
}, 8000);
window.intervals.auditAppend = setInterval(() => {
    if (state.activeRoute !== '#/governance' || governanceTab !== 'audit') return;
    const entry = {
        id: 'aud_' + Date.now(),
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actor: ['admin_01', 'system', 'agent_alpha'][Math.floor(Math.random()*3)],
        action: ['GRANT', 'REVOKE', 'UPDATE', 'DELETE'][Math.floor(Math.random()*4)],
        target: ['prod.sales', 'dev.metrics', 'ToolRegistry', 'API_KEY'][Math.floor(Math.random()*4)],
        status: 'SUCCESS'
    };
    state.governance.auditLogs.unshift(entry);
    if (state.governance.auditLogs.length > 50) state.governance.auditLogs.pop();
    const tbody = document.getElementById('audit-table-body');
    if (tbody) {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-border/50 hover:bg-white/5 transition-colors slide-in-top';
        tr.innerHTML = `
            <td class="py-3 px-4 font-mono text-xs text-text-muted">${entry.timestamp}</td>
            <td class="py-3 px-4 text-primary font-mono text-xs">${entry.actor}</td>
            <td class="py-3 px-4 text-white text-xs">${entry.action}</td>
            <td class="py-3 px-4 text-text-muted text-xs">${entry.target}</td>
            <td class="py-3 px-4 text-tertiary text-xs">SUCCESS</td>
        `;
        tbody.insertBefore(tr, tbody.firstChild);
        if (tbody.children.length > 10) tbody.removeChild(tbody.lastChild);
    }
}, 12000);
window.intervals.latencyUpdate = setInterval(() => {
    state.agents.forEach(agent => {
        const diff = Math.floor(Math.random() * 30) - 15;
        const oldLat = agent.latency;
        agent.latency = Math.max(10, agent.latency + diff);
        const tableLatCell = document.querySelector(`.agents-table-row[data-id="${agent.id}"] .latency-cell`);
        if (tableLatCell) {
            tableLatCell.innerText = agent.latency + 'ms';
            if (agent.latency > 700) {
                tableLatCell.classList.add('text-error');
                tableLatCell.classList.remove('text-text-muted');
            } else if (agent.latency < oldLat) {
                tableLatCell.style.color = 'var(--tertiary)';
                setTimeout(() => tableLatCell.style.color = '', 600);
            }
        }
    });
}, 4000);
    }, 100);
});
const originalAddNotification = addNotification;
addNotification = function(msg, type) {
    originalAddNotification(msg, type);
    const bell = document.querySelector('.material-symbols-outlined.text-text-muted[onclick="toggleNotificationsMenu()"]');
    const badge = document.getElementById('notif-count');
    if (bell) {
bell.classList.add('bell-shake');
setTimeout(() => bell.classList.remove('bell-shake'), 500);
    }
    if (badge) {
badge.classList.add('badge-scale');
setTimeout(() => badge.classList.remove('badge-scale'), 200);
    }
};
document.addEventListener('mousedown', function(e) {
    const btn = e.target.closest('.bg-primary-bright');
    if (btn) {
btn.classList.add('btn-ripple');
const rect = btn.getBoundingClientRect();
const span = document.createElement('span');
span.className = 'ripple-span';
const size = Math.max(rect.width, rect.height);
span.style.width = span.style.height = size + 'px';
span.style.left = e.clientX - rect.left - size/2 + 'px';
span.style.top = e.clientY - rect.top - size/2 + 'px';
btn.appendChild(span);
setTimeout(() => span.remove(), 500);
    }
});
const promptInput = document.getElementById('deploy-agent-prompt');
if (promptInput) {
    let debounceTimer;
    promptInput.addEventListener('input', (e) => {
clearTimeout(debounceTimer);
debounceTimer = setTimeout(() => {
    let preview = document.getElementById('prompt-preview-box');
    if (!preview) {
        const container = document.createElement('div');
        container.className = 'mt-3 p-3 glass-panel rounded border border-primary/20 relative';
        container.innerHTML = `
            <div class="text-[10px] text-primary-bright font-mono mb-1 absolute -top-2 left-2 bg-surface px-1">LIVE PROMPT PREVIEW</div>
            <div id="prompt-preview-box" class="text-xs text-white font-mono break-words"></div>
        `;
        promptInput.parentNode.appendChild(container);
        preview = document.getElementById('prompt-preview-box');
    }
    let text = e.target.value.substring(0, 120);
    if (e.target.value.length > 120) text += '...';
    preview.innerHTML = text + '<span class="log-cursor"></span>';
}, 150);
    });
}
const oldSubmitDeploy = submitDeployAgentForm;
submitDeployAgentForm = function(e) {
    e.preventDefault();
    const name = document.getElementById('deploy-agent-name').value.trim();
    if (!name) return showToast('Agent name required.', 'error');
    const form = document.getElementById('deploy-form');
    Array.from(form.elements || form.querySelectorAll('input, select, textarea, button')).forEach(el => el.disabled = true);
    const progBox = document.createElement('div');
    progBox.className = 'mt-4 space-y-2';
    form.appendChild(progBox);
    const steps = [
{ msg: "Compiling agent manifest...", ms: 800 },
{ msg: "Provisioning Kubernetes pod...", ms: 1000 },
{ msg: "Registering MCP tool bindings...", ms: 700 }
    ];
    let currentStep = 0;
    function runStep() {
if (currentStep >= steps.length) {
    progBox.innerHTML = `<div class="text-tertiary font-mono text-sm flex items-center gap-2"><span class="material-symbols-outlined">check_circle</span> Agent deployed successfully</div>`;
    const newAgent = { id: 'agent_' + Date.now(), name: name, model: document.getElementById('deploy-agent-model').value, status: 'ACTIVE', uptime: '0m', memory: '320 MB', latency: 220 };
    state.agents.push(newAgent);
    setTimeout(() => {
        closeDeployModal();
        renderAgentsTable();
        renderAgentHealthMiniCards();
        addNotification(`Fleet update: instance '${name}' deployed.`, 'info');
    }, 1500);
    return;
}
progBox.innerHTML = `
    <div class="flex justify-between text-xs text-text-muted mb-1 font-mono">
        <span>Step ${currentStep+1}/3: ${steps[currentStep].msg}</span>
        <span class="animate-pulse text-primary-bright">...</span>
    </div>
    <div class="w-full h-1 bg-surface-high rounded overflow-hidden">
        <div class="h-full bg-primary-bright" style="width: 0%; transition: width ${steps[currentStep].ms}ms linear"></div>
    </div>
`;
setTimeout(() => {
    const bar = progBox.querySelector('.bg-primary-bright');
    if(bar) bar.style.width = '100%';
}, 10);
setTimeout(() => {
    currentStep++;
    runStep();
}, steps[currentStep].ms);
    }
    runStep();
};
const sqlPanel = document.getElementById('sql-editor-panel');
if (sqlPanel) {
    sqlPanel.outerHTML = `<div id="sql-editor-panel" contenteditable="true" spellcheck="false" class="w-full h-32 bg-surface-high/50 border border-border rounded-lg p-3 text-sm text-white font-mono focus:outline-none focus:border-primary-bright transition-colors overflow-y-auto" style="white-space: pre-wrap;"></div>`;
    const newPanel = document.getElementById('sql-editor-panel');
    newPanel.innerText = "SELECT * FROM prod.sales.transactions\nWHERE amount > 1000\nORDER BY date DESC\nLIMIT 50;";
    function highlightSQL() {
const selection = window.getSelection();
const range = selection.getRangeAt(0);
const preCaretRange = range.cloneRange();
preCaretRange.selectNodeContents(newPanel);
preCaretRange.setEnd(range.endContainer, range.endOffset);
const caretOffset = preCaretRange.toString().length;
let text = newPanel.innerText;
text = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
text = text.replace(/\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|LIMIT|SUM|COUNT|AS|AND|OR)\b/gi, '<span class="sql-keyword">$1</span>');
text = text.replace(/\b(prod\.sales\.transactions|dev\.metrics\.logs)\b/gi, '<span class="sql-table">$1</span>');
text = text.replace(/('[^']*')/g, '<span class="sql-string">$1</span>');
text = text.replace(/\b(\d+)\b/g, '<span class="sql-number">$1</span>');
newPanel.innerHTML = text;
let charIndex = 0;
const nodeStack = [newPanel];
let node, foundStart = false, stop = false;
const newRange = document.createRange();
newRange.setStart(newPanel, 0);
newRange.collapse(true);
while (!stop && (node = nodeStack.pop())) {
    if (node.nodeType === 3) {
        const nextCharIndex = charIndex + node.length;
        if (!foundStart && caretOffset >= charIndex && caretOffset <= nextCharIndex) {
            newRange.setStart(node, caretOffset - charIndex);
            newRange.setEnd(node, caretOffset - charIndex);
            stop = true;
        }
        charIndex = nextCharIndex;
    } else {
        let i = node.childNodes.length;
        while (i--) nodeStack.push(node.childNodes[i]);
    }
}
selection.removeAllRanges();
selection.addRange(newRange);
    }
    newPanel.addEventListener('input', () => {
highlightSQL();
    });
    highlightSQL();
}
const oldShowToast = showToast;
showToast = function(msg, type='info') {
    oldShowToast(msg, type);
    const container = document.getElementById('toast-container');
    if (container && container.lastElementChild) {
const toast = container.lastElementChild;
toast.style.position = 'relative';
toast.style.overflow = 'hidden';
const prog = document.createElement('div');
prog.className = 'toast-progress ' + type;
toast.appendChild(prog);
setTimeout(() => prog.style.width = '0%', 10);
    }
};
const oldSimulateWorkflowRun = simulateWorkflowRun;
simulateWorkflowRun = function() {
    if (isSimulating) return;
    isSimulating = true;
    const tpl = state.workflows.find(w => w.id === selectedBuilderWorkflow);
    if (!tpl) { isSimulating = false; return; }
    const term = document.getElementById('builder-terminal');
    term.innerHTML = `<p class="text-tertiary-fixed">[System] Compilation completed. Launching flow tracing...</p>`;
    let step = 0;
    function runStep() {
if (step >= tpl.nodes.length) {
    isSimulating = false;
    const banner = document.createElement('div');
    banner.className = 'absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-tertiary text-bg font-bold px-6 py-2 rounded shadow-lg slide-in-top z-50';
    banner.innerText = 'PIPELINE COMPLETE';
    document.getElementById('workflow-canvas').appendChild(banner);
    setTimeout(() => banner.remove(), 2000);
    return;
}
const node = tpl.nodes[step];
const gNodes = document.querySelectorAll('#workflow-canvas g');
gNodes.forEach((g, idx) => {
    if (idx === step) {
        g.classList.add('node-active');
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute('x', parseInt(g.querySelector('rect').getAttribute('x')) + 100);
        text.setAttribute('y', parseInt(g.querySelector('rect').getAttribute('y')) + 75);
        text.setAttribute('fill', '#00d4ff');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('class', 'exec-tooltip slide-in-top');
        text.textContent = 'Executing...';
        g.appendChild(text);
        setTimeout(() => text.remove(), 600);
    } else {
        g.classList.remove('node-active');
    }
});
const lines = document.querySelectorAll('#workflow-canvas path.flow-line');
if (step > 0 && lines[step-1]) {
    lines[step-1].setAttribute('stroke', '#00d4ff');
    lines[step-1].setAttribute('stroke-width', '3');
    setTimeout(() => {
        lines[step-1].setAttribute('stroke', 'var(--border)');
        lines[step-1].setAttribute('stroke-width', '2');
    }, 500);
}
term.innerHTML += `<p class="text-white">&rarr; Running Node [${node.name}] - type: ${node.type} ... OK</p>`;
term.scrollTop = term.scrollHeight;
step++;
setTimeout(runStep, 600);
    }
    runStep();
};
window.addEventListener('load', () => {
    setTimeout(() => {
const treeItems = document.querySelectorAll('.catalog-tree-item, .schema-tree-item, .table-tree-item');
treeItems.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (item.nextElementSibling) item.nextElementSibling.focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (item.previousElementSibling) item.previousElementSibling.focus();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            item.click();
        }
    });
});
    }, 500);
});
window.addEventListener('load', () => {
    setTimeout(() => {
window.intervals.toolPing = setInterval(() => {
    state.tools.filter(t => t.status === 'ACTIVE').forEach(tool => {
        const card = document.querySelector(`.tool-card[data-id="${tool.id}"]`);
        if (!card) return;
        const dot = card.querySelector('.w-2\.5.h-2\.5.rounded-full');
        const badge = card.querySelector('.status-badge');
        if (dot && badge) {
            badge.innerText = 'PINGING...';
            dot.classList.add('pulse-cyan');
            setTimeout(() => {
                dot.classList.remove('pulse-cyan');
                const rnd = Math.random();
                if (rnd < 0.05) {
                    tool.status = 'DEGRADED';
                    badge.innerText = 'DEGRADED';
                    dot.className = 'w-2.5 h-2.5 rounded-full bg-secondary';
                    showToast(`Tool ${tool.name} degraded.`, 'error');
                } else if (rnd < 0.1) {
                    badge.innerText = 'RECONNECTING...';
                    setTimeout(() => { badge.innerText = 'ACTIVE'; }, 2000);
                } else {
                    badge.innerText = 'ACTIVE';
                }
            }, 1000);
        }
    });
}, 15000);
    }, 100);
});
const oldAskGenie = askGenieAgent;
askGenieAgent = function() {
    const input = document.getElementById('genie-input');
    const query = input.value.trim();
    if (!query) return;
    input.value = '';
    const history = document.getElementById('genie-history');
    history.innerHTML += `
<div class="flex justify-end mb-4">
    <div class="bg-surface-high border border-border rounded-lg px-3 py-2 max-w-[85%]">
        <p class="text-sm text-text">${query}</p>
    </div>
</div>
    `;
    const respId = 'genie_resp_' + Date.now();
    history.innerHTML += `
<div class="flex justify-start mb-4">
    <div class="w-8 h-8 rounded bg-primary-bright/10 border border-primary-bright/30 flex items-center justify-center mr-3 shrink-0">
        <span class="material-symbols-outlined text-primary-bright text-lg">magic_button</span>
    </div>
    <div class="bg-bg border border-border rounded-lg px-3 py-2 max-w-[85%]">
        <p id="${respId}" class="text-sm text-text font-mono"></p>
        <div id="${respId}_btn" class="mt-3 hidden">
            <button onclick="applyGenieQuery()" class="flex items-center gap-2 px-3 py-1.5 bg-primary-bright/10 hover:bg-primary-bright/20 text-primary-bright border border-primary-bright/30 rounded text-xs font-bold transition-colors slide-in-top">
                <span class="material-symbols-outlined text-sm">edit_document</span> Load to Editor
            </button>
        </div>
    </div>
</div>
    `;
    history.scrollTop = history.scrollHeight;
    const answerStr = "SELECT\n  c.category_name,\n  SUM(s.amount) as total_sales\nFROM prod.sales.transactions s\nJOIN prod.catalog.categories c ON s.category_id = c.id\nWHERE s.date >= CURRENT_DATE - INTERVAL '30' DAY\nGROUP BY 1\nORDER BY 2 DESC;";
    const words = answerStr.split(/(\s+)/);
    let curr = 0;
    const targetEl = document.getElementById(respId);
    function streamWord() {
if (curr >= words.length) {
    document.getElementById(respId + '_btn').classList.remove('hidden');
    return;
}
targetEl.innerText += words[curr];
targetEl.innerHTML += '<span class="log-cursor"></span>';
setTimeout(() => {
    targetEl.innerHTML = targetEl.innerHTML.replace('<span class="log-cursor"></span>', '');
    curr++;
    streamWord();
    history.scrollTop = history.scrollHeight;
}, 25);
    }
    setTimeout(streamWord, 300);
};
document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.copy-api-key');
    if (copyBtn) {
navigator.clipboard.writeText("sk-mcp-v2-8f92a...");
const icon = copyBtn.querySelector('.material-symbols-outlined');
if (icon) {
    icon.innerText = 'check';
    icon.classList.add('text-tertiary');
    setTimeout(() => {
        icon.innerText = 'content_copy';
        icon.classList.remove('text-tertiary');
    }, 2000);
}
showToast('API key copied to clipboard', 'success');
    }
});
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
e.preventDefault();
let cmd = document.getElementById('cmd-palette');
if (!cmd) {
    const div = document.createElement('div');
    div.id = 'cmd-palette';
    div.className = 'fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-bg/80 backdrop-blur-md transition-opacity hidden';
    div.innerHTML = `
        <div class="w-full max-w-2xl bg-surface border border-border rounded-xl shadow-2xl overflow-hidden font-mono flex flex-col">
            <div class="flex items-center px-4 py-3 border-b border-border">
                <span class="material-symbols-outlined text-text-muted mr-3">search</span>
                <input id="cmd-input" type="text" class="flex-1 bg-transparent border-none focus:outline-none text-white text-lg placeholder-text-muted" placeholder="Type a command or search..." />
                <span class="text-[10px] text-text-muted border border-border px-1.5 py-0.5 rounded ml-2">ESC</span>
            </div>
            <div id="cmd-results" class="max-h-[60vh] overflow-y-auto py-2">
                <div class="cmd-item px-4 py-3 hover:bg-white/5 cursor-pointer text-sm text-text flex items-center justify-between" data-action="nav_dashboard">
                    <div class="flex items-center gap-3"><span class="material-symbols-outlined text-text-muted">dashboard</span> Dashboard</div>
                    <span class="text-xs text-text-muted">Navigate</span>
                </div>
                <div class="cmd-item px-4 py-3 hover:bg-white/5 cursor-pointer text-sm text-text flex items-center justify-between" data-action="nav_agents">
                    <div class="flex items-center gap-3"><span class="material-symbols-outlined text-text-muted">smart_toy</span> Agents</div>
                    <span class="text-xs text-text-muted">Navigate</span>
                </div>
                <div class="cmd-item px-4 py-3 hover:bg-white/5 cursor-pointer text-sm text-text flex items-center justify-between" data-action="action_deploy">
                    <div class="flex items-center gap-3"><span class="material-symbols-outlined text-primary-bright">add_circle</span> Deploy New Agent</div>
                    <span class="text-xs text-primary-bright">Action</span>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(div);
    cmd = document.getElementById('cmd-palette');
    document.getElementById('cmd-input').addEventListener('input', (ev) => {
        const val = ev.target.value.toLowerCase();
        document.querySelectorAll('.cmd-item').forEach(item => {
            item.style.display = item.innerText.toLowerCase().includes(val) ? 'flex' : 'none';
        });
    });
    cmd.addEventListener('click', (ev) => {
        const it = ev.target.closest('.cmd-item');
        if (it) {
            const act = it.dataset.action;
            if (act.startsWith('nav_')) {
                window.location.hash = '#/' + act.split('_')[1];
            } else if (act === 'action_deploy') {
                window.location.hash = '#/agents';
                setTimeout(openDeployModal, 100);
            }
            cmd.classList.add('hidden');
        } else if (ev.target === cmd) {
            cmd.classList.add('hidden');
        }
    });
}
cmd.classList.remove('hidden');
document.getElementById('cmd-input').focus();
    }
    if (e.key === 'Escape') {
const cmd = document.getElementById('cmd-palette');
if (cmd && !cmd.classList.contains('hidden')) cmd.classList.add('hidden');
    }
});
window.addEventListener('load', () => {
    setTimeout(() => {
const centerPanel = document.querySelector('#catalog-center-panel .bg-surface-high.rounded-lg.p-4.border.border-border');
if (centerPanel) {
    const searchHtml = `
    <div class="mb-4 relative">
        <span class="material-symbols-outlined absolute left-3 top-2.5 text-text-muted text-sm">search</span>
        <input type="text" id="catalog-col-filter" class="w-full bg-surface border border-border rounded pl-9 pr-8 py-2 text-sm text-white focus:border-primary-bright focus:outline-none transition-colors" placeholder="Filter columns..." />
        <span id="catalog-col-clear" class="material-symbols-outlined absolute right-3 top-2.5 text-text-muted text-sm cursor-pointer hidden hover:text-white">close</span>
    </div>`;
    centerPanel.insertAdjacentHTML('afterbegin', searchHtml);
    const inp = document.getElementById('catalog-col-filter');
    const clr = document.getElementById('catalog-col-clear');
    inp.addEventListener('input', () => {
        const val = inp.value.toLowerCase();
        clr.style.display = val ? 'block' : 'none';
        const rows = document.querySelectorAll('#catalog-center-panel table tbody tr');
        rows.forEach(tr => {
            const colNameCell = tr.cells[0];
            if (!colNameCell) return;
            const text = colNameCell.innerText.toLowerCase();
            if (text.includes(val)) {
                tr.style.opacity = '1';
                tr.style.pointerEvents = 'auto';
                if (val) {
                    const regex = new RegExp(`(${val})`, 'gi');
                    colNameCell.innerHTML = colNameCell.innerText.replace(regex, '<mark class="bg-primary-bright/20 text-primary-bright rounded px-0.5">$1</mark>');
                } else {
                    colNameCell.innerHTML = colNameCell.innerText;
                }
            } else {
                tr.style.opacity = '0.2';
                tr.style.pointerEvents = 'none';
                colNameCell.innerHTML = colNameCell.innerText;
            }
        });
    });
    clr.addEventListener('click', () => {
        inp.value = '';
        inp.dispatchEvent(new Event('input'));
    });
}
    }, 500);
});
const oldRenderAgents = renderAgentsTable;
renderAgentsTable = function() {
    const tbody = document.getElementById('agents-table-body');
    if (!tbody) return;
    let sortedAgents = [...state.agents];
    if (agentSort.field) {
sortedAgents.sort((a, b) => {
    let valA = a[agentSort.field];
    let valB = b[agentSort.field];
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return agentSort.direction === 'asc' ? -1 : 1;
    if (valA > valB) return agentSort.direction === 'asc' ? 1 : -1;
    return 0;
});
    }
    const fragment = document.createDocumentFragment();
    sortedAgents.forEach(agent => {
const isExpanded = expandedAgents.includes(agent.id);
const tr = document.createElement('tr');
tr.className = `agents-table-row border-b border-border/50 hover:bg-white/5 transition-colors cursor-pointer ${agent.status === 'ERROR' ? 'agent-row-error' : ''}`;
tr.setAttribute('data-id', agent.id);
tr.onclick = () => toggleAgentRowExpand(agent.id);
let statusColor = 'text-tertiary';
let pulseClass = 'pulse-mint';
if (agent.status === 'ERROR') { statusColor = 'text-error'; pulseClass = 'pulse-red'; }
if (agent.status === 'WARN') { statusColor = 'text-secondary'; pulseClass = ''; }
if (agent.status === 'DEGRADED') { statusColor = 'text-secondary'; pulseClass = ''; }
if (agent.status === 'STOPPED') { statusColor = 'text-text-muted'; pulseClass = ''; }
const warningIcon = agent.status === 'ERROR' ? `<span class="material-symbols-outlined text-error text-sm ml-2">warning</span>` : '';
tr.innerHTML = `
    <td class="py-3 px-4">
        <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-text-muted transition-transform ${isExpanded ? 'rotate-90' : ''}">chevron_right</span>
            <span class="font-bold text-white flex items-center">${agent.name} ${warningIcon}</span>
        </div>
    </td>
    <td class="py-3 px-4 text-text-muted text-sm font-mono">${agent.model}</td>
    <td class="py-3 px-4">
        <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-current ${statusColor} ${pulseClass}"></div>
            <span class="${statusColor} font-bold text-xs">${agent.status}</span>
        </div>
    </td>
    <td class="py-3 px-4 text-text-muted text-sm font-mono">${agent.uptime}</td>
    <td class="py-3 px-4 text-text-muted text-sm font-mono">${agent.memory}</td>
    <td class="py-3 px-4 text-text-muted text-sm font-mono latency-cell">${agent.latency}ms</td>
    <td class="py-3 px-4 text-right">
        <div class="flex justify-end gap-2" onclick="event.stopPropagation()">
            <button onclick="triggerAgentAction('${agent.id}', 'restart')" class="p-1.5 text-text-muted hover:text-white hover:bg-white/10 rounded transition-colors" title="Restart">
                <span class="material-symbols-outlined text-sm">restart_alt</span>
            </button>
            <button onclick="openAgentTraceView('${agent.id}')" class="p-1.5 text-text-muted hover:text-primary-bright hover:bg-primary-bright/10 rounded transition-colors" title="View Traces">
                <span class="material-symbols-outlined text-sm">history</span>
            </button>
        </div>
    </td>
`;
fragment.appendChild(tr);
if (isExpanded) {
    const expTr = document.createElement('tr');
    expTr.className = 'bg-surface-high/30 border-b border-border/50';
    expTr.innerHTML = `
        <td colspan="7" class="p-4">
            <div class="flex items-start gap-8">
                <div class="flex-1">
                    <p class="text-xs text-text-muted font-mono mb-2 uppercase tracking-wider">System Prompt excerpt</p>
                    <div class="bg-bg border border-border rounded p-3 text-xs font-mono text-text/80 line-clamp-3">
                        You are a data operations agent... Use Unity Catalog to find tables and Genie to query them...
                    </div>
                </div>
                <div class="w-64">
                    <p class="text-xs text-text-muted font-mono mb-2 uppercase tracking-wider">Recent Activity</p>
                    <ul class="text-xs space-y-1.5">
                        <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tertiary"></span><span class="text-white">Queried prod.sales</span></li>
                        <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tertiary"></span><span class="text-white">Searched Vector index</span></li>
                        <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span><span class="text-text-muted">Retried connection</span></li>
                    </ul>
                </div>
            </div>
        </td>
    `;
    fragment.appendChild(expTr);
}
    });
    tbody.innerHTML = '';
    tbody.appendChild(fragment);
};
window.intervals.statusBanner = setInterval(() => {
    let errAgent = state.agents.find(a => a.status === 'ERROR');
    let banner = document.getElementById('system-alert-banner');
    if (errAgent && !banner) {
banner = document.createElement('div');
banner.id = 'system-alert-banner';
banner.className = 'mx-6 mt-4 p-3 glass-panel border-l-4 border-error rounded-r flex items-center justify-between slide-in-top transition-all duration-300';
banner.innerHTML = `
    <div class="flex items-center gap-3">
        <span class="material-symbols-outlined text-error">warning</span>
        <span class="text-white text-sm font-bold">System Alert: ${errAgent.name} has entered ERROR state. Automated recovery in progress.</span>
    </div>
    <div class="flex items-center gap-4">
        <button onclick="window.location.hash='#/agents'" class="text-xs text-primary-bright hover:underline font-bold">View Agent &rarr;</button>
        <button onclick="this.parentElement.parentElement.remove()" class="text-text-muted hover:text-white"><span class="material-symbols-outlined text-sm">close</span></button>
    </div>
`;
const mainContent = document.querySelector('main');
if (mainContent) mainContent.insertBefore(banner, mainContent.firstChild);
    } else if (!errAgent && banner) {
banner.style.opacity = '0';
banner.style.transform = 'translateY(-10px)';
setTimeout(() => banner.remove(), 300);
    }
}, 2000);
let hoverTooltip = null;
let hoverTimer;
function createTooltip() {
    if (!hoverTooltip) {
hoverTooltip = document.createElement('div');
hoverTooltip.className = 'fixed z-[100] p-2 text-xs font-mono bg-custom-dark/95 border border-border rounded shadow-xl pointer-events-none opacity-0 transition-opacity duration-150';
document.body.appendChild(hoverTooltip);
    }
    return hoverTooltip;
}
document.addEventListener('mousemove', (e) => {
    cancelAnimationFrame(hoverTimer);
    hoverTimer = requestAnimationFrame(() => {
const tt = createTooltip();
const cell = e.target.closest('.heatmap-cell'); // Assuming cells have this class, or we check closest td
if (cell && cell.hasAttribute('title')) {
    const title = cell.getAttribute('title');
    tt.innerHTML = title.replace(/\|/g, '<br/>'); // Format title
    tt.style.left = (e.clientX + 10) + 'px';
    tt.style.top = (e.clientY + 10) + 'px';
    tt.style.opacity = '1';
    cell.removeAttribute('title'); // hide native
    cell.setAttribute('data-tt', title);
} else if (cell && cell.hasAttribute('data-tt')) {
    tt.style.left = (e.clientX + 10) + 'px';
    tt.style.top = (e.clientY + 10) + 'px';
    tt.style.opacity = '1';
} else if (e.target.closest('#analytics-chart')) {
    const svg = e.target.closest('#analytics-chart');
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const w = rect.width;
    if (x >= 0 && x <= w) {
        const ratio = x / w;
        const ptU = Math.floor(800 + Math.sin(ratio * 10) * 100);
        const ptV = Math.floor(600 + Math.cos(ratio * 10) * 100);
        const ptG = Math.floor(400 + Math.sin(ratio * 5) * 50);
        tt.innerHTML = `Unity Catalog: ${ptU} calls<br>Vector Search: ${ptV} calls<br>Genie SQL: ${ptG} calls`;
        tt.style.left = (e.clientX + 15) + 'px';
        tt.style.top = (e.clientY - 40) + 'px';
        tt.style.opacity = '1';
    }
} else {
    tt.style.opacity = '0';
}
    });
});
const oldHandleHashRoute = handleHashRoute;
handleHashRoute = function() {
    const pages = document.querySelectorAll('.page-container');
    const targetHash = window.location.hash || '#/dashboard';
    pages.forEach(p => {
if (!p.classList.contains('hidden')) {
    p.style.opacity = '0';
    p.style.transform = 'translateY(8px)';
    setTimeout(() => p.classList.add('hidden'), 150);
}
    });
    setTimeout(() => {
oldHandleHashRoute(); // sets hidden correctly based on hash map
pages.forEach(p => {
    if (!p.classList.contains('hidden')) {
        p.style.opacity = '0';
        p.style.transform = 'translateY(8px)';
        void p.offsetWidth;
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
    }
});
    }, 150);
};
async function safeFetchMock(fn) {
    try {
await fn();
    } catch (e) {
showToast('Async operation failed: ' + e.message, 'error');
    }
}
window.addEventListener('load', () => {
    setTimeout(() => {
const govCells = document.querySelectorAll('#page-governance td.border');
govCells.forEach(c => {
    c.classList.add('heatmap-cell');
    if (c.classList.contains('bg-tertiary/20')) {
        c.setAttribute('title', 'Role: Data Scientist | Tool: VectorSearch | Permission: GRANT | Last updated: 2026-06-01');
    } else {
        c.setAttribute('title', 'Role: Default | Tool: Unknown | Permission: DENY | Last updated: 2026-06-01');
    }
});
    }, 1000);
});

// ==========================================
// REAL-TIME AGENT CHAT & MCP WEBSOCKET LOGIC
// ==========================================

let chatWs = null;

function connectChatWebSocket() {
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${wsProtocol}//${window.location.host}/api/ws`;
    
    chatWs = new WebSocket(wsUrl);
    
    const statusInd = document.getElementById('ws-status-indicator');
    const statusText = document.getElementById('ws-status-text');
    
    chatWs.onopen = () => {
        statusInd.className = 'w-2.5 h-2.5 rounded-full bg-tertiary pulse-mint';
        statusText.className = 'text-xs font-mono text-tertiary uppercase font-bold tracking-wider';
        statusText.innerText = 'Connected';
        
        // Try to auth using key from localStorage
        const apiKey = localStorage.getItem('openai_api_key');
        if (apiKey) {
            chatWs.send(JSON.stringify({ type: 'init', apiKey }));
        } else {
            addChatMessage('System', '⚠️ No OpenAI API Key found. Please add your key in the Settings page.', 'system');
        }
    };
    
    chatWs.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        
        if (msg.type === 'connected') {
            console.log('WS authenticated successfully.');
        } else if (msg.type === 'message') {
            document.getElementById('chat-typing-indicator').innerText = '';
            addChatMessage('AgentOS', msg.content, 'assistant');
        } else if (msg.type === 'thinking') {
            if (msg.status === 'started') {
                document.getElementById('chat-typing-indicator').innerText = 'Agent is thinking...';
            } else if (msg.status === 'tool_calls') {
                document.getElementById('chat-typing-indicator').innerText = `Calling tools: ${msg.calls.map(c => c.function.name).join(', ')}...`;
            }
        } else if (msg.type === 'tool_result') {
            document.getElementById('chat-typing-indicator').innerText = `Tool ${msg.name} returned in ${msg.latency}ms...`;
            addToolCallCard(msg.name, msg.result, msg.latency);
            
            // Add to Dashboard live feed
            let now = new Date();
            state.logs.push({
                time: now.toTimeString().split(' ')[0],
                agent: 'AgentOS',
                action: msg.name,
                status: 'SUCCESS'
            });
            if (state.logs.length > 30) state.logs.shift();
            renderDashboardLogs();
            
            // Update KPIs
            state.kpis.toolCalls++;
            let callsEl = document.getElementById('kpi-calls');
            if (callsEl) callsEl.innerText = state.kpis.toolCalls;
        } else if (msg.type === 'error') {
            document.getElementById('chat-typing-indicator').innerText = '';
            addChatMessage('System Error', msg.content, 'error');
        }
    };
    
    chatWs.onclose = () => {
        statusInd.className = 'w-2.5 h-2.5 rounded-full bg-error pulse-red';
        statusText.className = 'text-xs font-mono text-error uppercase font-bold tracking-wider';
        statusText.innerText = 'Disconnected';
        setTimeout(connectChatWebSocket, 3000); // Reconnect loop
    };
}

function addChatMessage(sender, text, type) {
    const container = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `flex items-start gap-4 ${type === 'user' ? 'flex-row-reverse' : ''}`;
    
    let icon = type === 'user' ? 'person' : (type === 'error' ? 'error' : 'smart_toy');
    let iconColor = type === 'user' ? 'text-white' : (type === 'error' ? 'text-error' : 'text-primary');
    let bgCol = type === 'user' ? 'bg-primary-bright/20 border-primary-bright/40' : (type === 'error' ? 'bg-error/20 border-error/40' : 'bg-primary/20 border-primary/40');
    let bubbleCol = type === 'user' ? 'bg-primary-bright/10 border-primary-bright/30' : (type === 'error' ? 'bg-error/10 border-error/30' : 'bg-surface border-border');
    
    div.innerHTML = `
        <div class="w-8 h-8 rounded-full ${bgCol} flex items-center justify-center flex-shrink-0 border">
            <span class="material-symbols-outlined ${iconColor} text-sm">${icon}</span>
        </div>
        <div class="${bubbleCol} border p-3 rounded-xl ${type === 'user' ? 'rounded-tr-none' : 'rounded-tl-none'} max-w-[85%] shadow-lg">
            <p class="text-white text-sm font-body whitespace-pre-wrap">${text}</p>
        </div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function addToolCallCard(name, result, latency) {
    const container = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = 'flex items-start gap-4';
    div.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-transparent flex items-center justify-center flex-shrink-0"></div>
        <div class="bg-surface-high/30 border border-tertiary/30 p-2 rounded max-w-[85%] w-full shadow text-[11px] font-mono">
            <div class="flex justify-between text-text-muted mb-1 border-b border-tertiary/10 pb-1">
                <span class="text-tertiary font-bold flex items-center gap-1">
                    <span class="material-symbols-outlined text-[12px]">build</span>
                    Tool Executed: ${name}
                </span>
                <span>${latency}ms</span>
            </div>
            <div class="text-text-muted opacity-80 whitespace-pre-wrap truncate hover:whitespace-normal hover:break-all max-h-32 overflow-y-auto cursor-pointer">${result}</div>
        </div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

window.addEventListener('load', () => {
    connectChatWebSocket();
    
    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send-btn');
    
    const sendMsg = () => {
        const text = input.value.trim();
        if (text && chatWs && chatWs.readyState === WebSocket.OPEN) {
            addChatMessage('You', text, 'user');
            chatWs.send(JSON.stringify({ type: 'chat', content: text }));
            input.value = '';
        }
    };
    
    sendBtn.addEventListener('click', sendMsg);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMsg();
        }
    });
});
