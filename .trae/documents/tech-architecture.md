## 1. Architecture Design

```mermaid
flowchart TD
    subgraph Frontend["Frontend — React + Vite"]
        A[MainControlPage]
        A --> B[DockerStatus]
        A --> C[ServerStatus]
        A --> D[ModelList]
        A --> E[FixedParameters]
        A --> F[ActionBar]
    end

    subgraph Backend["Backend — Express.js"]
        G[Docker Controller]
        H[Model Controller]
        I[Config Controller]
    end

    subgraph External["External Services"]
        J[Docker Engine]
        K[llama.cpp Container]
        L[GGUF Model Files]
    end

    subgraph Data["Data Layer"]
        M[(config.json)]
    end

    B --> G
    C --> G
    D --> H
    E --> H
    F --> G
    F --> I

    G --> J
    G --> K
    H --> L
    I --> M

    J --> K
    K --> L
```

## 2. Technology Description

- **Frontend**: React 18 + TypeScript + Tailwind CSS 3 + Vite
- **State Management**: Zustand (lightweight global state for server status, selected model, Docker status)
- **Backend**: Express.js 4 (Node.js) — handles Docker API calls, model file scanning, and config persistence
- **Database**: None (file-based config storage via JSON)
- **Initialization Tool**: vite-init with `react-express-ts` template

## 3. Route Definitions

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/docker/status` | GET | Check Docker daemon connectivity |
| `/api/models` | GET | Scan and list GGUF model files with metadata (size, modified date, config status) |
| `/api/server/start` | POST | Launch LLM server Docker container with selected model and fixed parameters |
| `/api/server/stop` | POST | Stop running LLM server container |
| `/api/server/status` | GET | Get current server running state |
| `/api/config` | GET | Load saved configuration (selected model, parameters) |
| `/api/config` | PUT | Save configuration |

## 4. API Definitions

### 4.1 Docker Status
```typescript
interface DockerStatusResponse {
  status: 'ok' | 'disconnected';
  containerId?: string;
}
```

### 4.2 Model List
```typescript
interface ModelInfo {
  id: string;
  filename: string;
  path: string;
  sizeGB: number;
  lastModified: string; // ISO date string
  hasConfig: boolean;
}

type ModelListResponse = ModelInfo[];
```

### 4.3 Server Control
```typescript
interface StartServerRequest {
  modelId: string;
}

interface StartServerResponse {
  success: boolean;
  containerId?: string;
  message?: string;
}

interface StopServerResponse {
  success: boolean;
  message?: string;
}

interface ServerStatusResponse {
  running: boolean;
  modelId?: string;
  containerId?: string;
  port?: number;
}
```

### 4.4 Configuration
```typescript
interface AppConfig {
  selectedModelId: string | null;
  fixedParams: {
    jinja: boolean;
    noMmap: boolean;
    flashAttn: 'on' | 'off';
    host: string;
    port: number;
  };
}

type ConfigResponse = AppConfig;
```

## 5. Server Architecture Diagram

```mermaid
flowchart TD
    subgraph Express App
        A[Routes] --> B[Controllers]
        B --> C[Services]
        C --> D[Docker Service]
        C --> E[File Scanner]
        C --> F[Config Store]
    end

    D -->|dockerode| G[Docker Engine]
    E -->|fs.readdir| H[Models Directory]
    F -->|fs.read/write| I[(config.json)]
```

## 6. Data Model

### 6.1 Configuration Data Model

```mermaid
erDiagram
    CONFIG ||--o{ MODEL : "selects"
    CONFIG {
        string selectedModelId
        boolean jinja
        boolean noMmap
        string flashAttn
        string host
        number port
    }
    MODEL {
        string id
        string filename
        string path
        number sizeGB
        string lastModified
        boolean hasConfig
    }
```

### 6.2 Configuration JSON Schema

```json
{
  "selectedModelId": "DeepSeek-R1-Distill-Llama-8B-Q8_0",
  "fixedParams": {
    "jinja": true,
    "noMmap": true,
    "flashAttn": "on",
    "host": "0.0.0.0",
    "port": 7641
  }
}
```

## 7. Project Structure

```
local-llm-manager/
├── src/                          # Frontend source
│   ├── components/
│   │   ├── DockerStatus.tsx
│   │   ├── ServerStatus.tsx
│   │   ├── ModelList.tsx
│   │   ├── ModelItem.tsx
│   │   ├── FixedParameters.tsx
│   │   ├── ParameterRow.tsx
│   │   └── ActionBar.tsx
│   ├── pages/
│   │   └── MainControlPage.tsx
│   ├── store/
│   │   └── useAppStore.ts       # Zustand global state
│   ├── hooks/
│   │   └── useServerStatus.ts
│   ├── utils/
│   │   └── formatters.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── api/                          # Backend source
│   ├── controllers/
│   │   ├── dockerController.ts
│   │   ├── modelController.ts
│   │   └── serverController.ts
│   ├── services/
│   │   ├── dockerService.ts
│   │   ├── modelService.ts
│   │   └── configService.ts
│   ├── routes/
│   │   └── index.ts
│   └── index.ts
├── shared/
│   └── types.ts                  # Shared type definitions
├── .trae/
│   └── documents/
│       ├── prd.md
│       └── tech-architecture.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```