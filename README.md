# MCP AgentOS — Enterprise AI Agent Operations Dashboard

A fully dynamic, multi-page enterprise web application for managing AI Agent operations built on **Databricks**, **Unity Catalog**, **Vector Search**, **Genie SQL Agent**, and **LangGraph**.

Upload an OpenAI API key in the .env file the working of the MCP Agent.

> **Theme**: Dark cyberpunk-enterprise (Datadog × Databricks × Vercel AI SDK)

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

---

## Quick Start

```bash
# Clone the repo
git clone https://github.com/surya-20066/MCP_agent.git
cd MCP_agent

# Serve locally (Python)
python -m http.server 8000

# Open in browser
# http://localhost:8000
```

No build step required — pure HTML/CSS/JS with Tailwind CDN.

---

## Project Structure

```
MCP_agent/
├── index.html    # HTML structure & layout (1,178 lines)
├── styles.css    # Custom CSS animations & overrides (199 lines)
├── app.js        # All application logic & state (2,759 lines)
└── README.md     # This file
```

---

## What You Can Do — Complete Feature Guide

### 1. Dashboard (`#/dashboard`)
| Feature | How to Use |
|---------|-----------|
| **KPI Count-Up Animations** | Navigate to Dashboard — numbers animate from 0 to their values |
| **Live Activity Stream** | Watch real-time logs auto-generate every 2.5 seconds |
| **Log Filtering** | Click `ALL`, `SUCCESS`, `RETRY`, or `ERROR` buttons to filter the stream |
| **Pipeline Visualization** | See the real-time SVG DAG with animated flow lines |
| **Node Inspection** | Click any pipeline node (USER, ROUTER, DISPATCHER, etc.) to open a config drawer |
| **Agent Health Cards** | Mini status cards refresh every 5s with latency and status updates |
| **Sparkline Flash** | KPI sparklines pulse every 6 seconds with value highlight flashes |

### 2. Agent Fleet (`#/agents`)
| Feature | How to Use |
|---------|-----------|
| **Agent Table** | View all 8 agents with ID, name, type, status, tasks, latency, memory |
| **Column Sorting** | Click any column header (↕) to sort ascending/descending |
| **Deploy New Agent** | Click **DEPLOY NEW AGENT** → fill the modal form → deploy with 3-step progress animation |
| **Live Prompt Preview** | Type in the System Prompt field to see a real-time terminal preview |
| **Agent Actions** | Click Pause/Restart/Kill icons on any agent row |
| **Error State Simulation** | Every 30 seconds, a random agent may enter ERROR state with a system alert banner |
| **Latency Updates** | Agent latencies update every 4 seconds with color-coded changes |

### 3. Tool Registry (`#/tools`)
| Feature | How to Use |
|---------|-----------|
| **Tool Cards Grid** | View 5 MCP tools with status badges, endpoints, and toggle switches |
| **Status Tabs** | Filter by `ALL`, `ACTIVE`, `DEGRADED`, `INACTIVE` |
| **Search** | Type in the search bar to filter by name, provider, or endpoint |
| **Enable/Disable Toggle** | Click the toggle switch on any tool card |
| **Register New Tool** | Click **REGISTER NEW TOOL** → fill the drawer form with OpenAPI details |
| **Test Connection** | Click **TEST OPENAPI CONNECTION** in the register drawer to simulate a ping |
| **Tool Health Ping** | Active tools get pinged every 15 seconds with status validation |

### 4. Workflow Builder (`#/workflows`)
| Feature | How to Use |
|---------|-----------|
| **Template Selection** | Click `RAG Pipeline`, `SQL Analytics Agent`, or `Multi-Agent Router` prebuilt templates |
| **DAG Canvas** | Interactive SVG workflow graph renders dynamically per template |
| **Node Selection** | Click any node on the canvas to view/edit properties in the right panel |
| **Property Editing** | Edit node name, type, color, and icon — click **SAVE** to apply |
| **Run Simulation** | Click **RUN SIMULATION** → watch nodes highlight step-by-step with execution logs |
| **Export JSON** | Click **Export JSON** to download the workflow definition |

### 5. Unity Catalog (`#/catalog`)
| Feature | How to Use |
|---------|-----------|
| **Schema Tree Navigation** | Expand catalogs → schemas → tables in the left tree panel |
| **Table Selection** | Click any table to load its metadata in the center panel |
| **Center Panel Tabs** | Switch between `Columns`, `Lineage`, `Permissions`, `Sample Data` |
| **Column Filter** | Search/filter columns in the schema table view |
| **SQL Editor** | Write SQL queries with syntax highlighting in the bottom editor |
| **Execute Query** | Click **RUN EXECUTION** to simulate a Databricks SQL query |
| **Query History** | Select from saved queries in the history dropdown |
| **Genie AI Chat** | Click **Ask Genie** → type a natural language question → watch streaming SQL response |
| **Apply to Editor** | Click **Load to Editor** on Genie's response to paste the SQL |
| **Delta Sharing** | Click **Delta Sharing Exchange** to generate a sharing credential file |
| **Keyboard Navigation** | Use Arrow keys + Enter in the tree view |

### 6. Governance (`#/governance`)
| Feature | How to Use |
|---------|-----------|
| **Access Control Tab** | View RBAC roles table and permissions heatmap matrix |
| **Heatmap Hover** | Hover over GRANT/DENY cells for tooltip details |
| **Audit Log Tab** | Real-time audit entries with severity filtering and search |
| **Auto-Append** | New audit entries slide in every 12 seconds when viewing the audit tab |
| **Severity Filter** | Filter by ALL, INFO, WARNING, CRITICAL |
| **Policies Tab** | View/toggle governance policies with enable/disable switches |
| **Export CSV** | Click **EXPORT CSV LOGS** to simulate an audit export |
| **7-Day Trend Chart** | Visual bar chart showing audit event frequency |

### 7. Analytics (`#/analytics`)
| Feature | How to Use |
|---------|-----------|
| **Tool Call Volume Chart** | Multi-line SVG chart (Unity Catalog, Vector Search, Genie SQL) |
| **Chart Hover Tooltips** | Hover over the chart to see dynamic data values |
| **Vector Search Gauge** | Animated circular gauge showing 99.8% hit rate |
| **Latency Distribution** | Horizontal bar chart showing P95 latency per agent |
| **Error Rate Chart** | Area chart with gradient showing error rate trends |
| **Time Range Selector** | Click `1h`, `6h`, `24h`, `7d`, `30d` to change the analysis window |
| **Top Queries Table** | View most requested NL agent queries with tool and latency breakdown |
| **Chart Animations** | All SVG paths animate with stroke-dashoffset on page load |

### 8. Settings (`#/settings`)
| Feature | How to Use |
|---------|-----------|
| **General Settings** | Configure platform name, default model, and log retention |
| **API Access Tokens** | View, generate, and revoke API keys with scope management |
| **Databases & Webhooks** | Toggle Databricks, Pinecone, Slack, and PagerDuty integrations |
| **System Alerts** | Configure webhook alert URL for notifications |
| **Danger Zone** | Wipe state database (with confirmation modal) to reset all data |

### Global Features (Available Everywhere)
| Feature | How to Use |
|---------|-----------|
| **Command Palette** | Press `Ctrl+K` (or `Cmd+K`) to open the omni-search command palette |
| **Notifications Bell** | Click the bell icon → view system alerts → dismiss all |
| **Bell Shake Animation** | The bell shakes when new notifications arrive |
| **Toast Notifications** | System events trigger slide-in toasts with progress bars |
| **Button Ripple Effects** | Click any primary button for a material ripple animation |
| **Panel Hover Shimmer** | Hover over glass panels for a subtle shimmer effect |
| **Page Transitions** | Smooth fade + slide animations when switching between pages |
| **System Alert Banner** | When an agent enters ERROR state, a banner appears at the top |
| **Sidebar Collapse** | Click the collapse button to minimize the sidebar |
| **Mobile Bottom Nav** | On screens < 768px, a mobile navigation bar appears at the bottom |
| **Dark Cyberpunk Theme** | Custom dot-grid background, neon glow effects, and glassmorphism |

---

## Tech Stack

- **HTML5** — Semantic structure with SEO meta tags
- **Tailwind CSS** (CDN) — Utility-first styling with custom config
- **Vanilla CSS** — Custom animations, keyframes, and micro-interactions
- **Vanilla JavaScript** — Zero dependencies, pure DOM manipulation
- **Google Fonts** — Chakra Petch, Inter, IBM Plex Mono
- **Material Symbols** — Google's icon library

---

## License

MIT
