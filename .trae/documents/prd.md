## 1. Product Overview

A **Local LLM Manager** — a desktop-style web interface for managing and orchestrating local large language model inference via Docker containers. Users can select GGUF model files, configure runtime parameters, and start/stop LLM serving with a single control panel. Target users are developers, researchers, and power users running llama.cpp or compatible local LLM backends.

- **Core value**: Simplifies the operational complexity of managing local LLM inference workloads in Docker, providing a clean, intuitive UI for model selection, parameter configuration, and server lifecycle management.
- **Market positioning**: Developer tooling / local AI infrastructure management utility.

## 2. Core Features

### 2.1 Feature Module

1. **Home / Main Control Page**: Docker status indicator, model selection list, parameter display, start/stop controls

### 2.2 Page Details

| Page Name | Module Name | Feature Description |
|-----------|-------------|---------------------|
| Main Control Page | Docker Status Bar | Shows Docker connection status with colored badge (OK / disconnected) |
| Main Control Page | Server Status Indicator | Shows current LLM server state (Stopped / Running) with animated dot |
| Main Control Page | Model List | Scrollable list of discovered GGUF model files with radio selection, file size, last-modified date, and configuration badge |
| Main Control Page | Fixed Parameters Panel | Displays hard-coded startup parameters (jinja, mmap, flash-attn, host/port) with descriptions |
| Main Control Page | Action Buttons | Start button, Stop button, and Save Config action |

## 3. Core Process

```mermaid
flowchart TD
    A[User opens app] --> B{Docker OK?}
    B -->|Yes| C[Load model list]
    B -->|No| D[Show Docker error state]
    C --> E[Display models with metadata]
    E --> F[User selects model]
    F --> G[User reviews fixed parameters]
    G --> H{User clicks Start?}
    H -->|Yes| I[Launch LLM server via Docker]
    I --> J[Status changes to Running]
    J --> K[Server accessible on port 7641]
    H -->|No| L[User clicks Save Config]
    L --> M[Persist model selection to config]
    K --> N{User clicks Stop?}
    N -->|Yes| O[Stop Docker container]
    O --> P[Status returns to Stopped]
```

## 4. User Interface Design

### 4.1 Design Style

- **Color palette**: Warm earth tones — cream/beige backgrounds (#f5f2ed), dark forest green headers (#2d3b36), muted sage accents, rust/terracotta for the stop button, soft green for status OK and start button
- **Primary color**: Dark forest green (#2d3b36)
- **Accent color**: Sage/muted green for selections and badges
- **Button style**: Rounded rectangular buttons with subtle hover transitions. Start button = green tinted, Stop button = terracotta/rust, Save Config = plain text link
- **Typography**: Clean sans-serif (system font stack), medium weight for labels, regular for body. Monospace for command-line parameters.
- **Layout style**: Single-column card-based layout with horizontal rules and section dividers. Generous whitespace.
- **Icon style**: Minimal — radio circles, colored status dots, no decorative icons

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Main Control Page | Header Bar | Dark green background, white text "Local LLM Manager", green pill badge "Docker: OK" on right |
| Main Control Page | Status Row | Light gray card, red pulsing dot + "Stopped" label |
| Main Control Page | Models Section | "MODELS" label, thin separator, list items each with: radio circle, model name, file size (right-aligned), date (right-aligned), optional "CFG" green badge |
| Main Control Page | Fixed Parameters | "FESTE PARAMETER" label, separator, description text, 4 rows each with: left monospace command (e.g. `--jinja`), right description text |
| Main Control Page | Action Bar | Start button (green tint), Stop button (rust tint), "Config speichern" text link right-aligned |

### 4.3 Responsiveness

- **Desktop-first**: Optimized for wide desktop displays (1200px+)
- **Tablet-adaptive**: Models list becomes single column below 768px
- **Mobile**: Full vertical stack, action buttons stretch to full width
- **Touch optimization**: Minimum 44px touch targets for all interactive elements

### 4.4 Key Design Decisions

- The interface uses a deliberately **warm, non-technical aesthetic** to contrast with typical developer tools — cream backgrounds, muted earth tones, and generous whitespace create a calm, focused workspace
- The fixed parameters are displayed as **read-only cards** to emphasize they are system-configured and not user-editable
- Model rows use **radio buttons** (not checkboxes) to enforce single-model selection — only one LLM can be served at a time
- The "CFG" badge on certain models indicates those models have associated configuration profiles