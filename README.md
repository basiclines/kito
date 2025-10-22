# Kito

Kito is a multi-editor plugin architecture for Figma, Penpot, and Framer — built to unify how plugins are developed across the design ecosystem. Write your plugin once. Run it everywhere. Open, modular, and built for the next generation of design tools.

## Overview

kito provides a clean, type-safe abstraction layer for building plugins that work across multiple design tools. The library enforces explicit context separation to prevent common plugin development mistakes.

## Key Features

- **Explicit Context Separation**: `kito/editor` vs `kito/ui` imports
- **Design Tool Abstraction**: Unified API for Figma and Penpot
- **TypeScript Support**: Full type safety and IntelliSense
- **Zero Configuration**: Auto-detects design tool context
- **Modern Build**: ESM-only, tree-shakeable, optimized bundles

## Installation

### Development (Local Library)

Add to your project's `package.json`:

```json
{
  "dependencies": {
    "kito": "file:./kito"
  }
}
```

Then run:
```bash
bun install
```

### Production (npm - Coming Soon)

```bash
bun add kito
```

## Quick Start

### Editor Context (Plugin Sandbox)

```typescript
// Import for Editor context (runs in plugin sandbox)
import { Environment } from 'kito/editor'

// Detect current design tool
const tool = Environment.getCurrent()
console.log(`Running in ${tool}`) // 'figma' or 'penpot'

// Get command that triggered the plugin
const command = Environment.getCurrentCommand()
console.log(`Command: ${command}`) // 'tidy' or null

// Check specific design tool
if (Environment.isFigma()) {
  console.log('Using Figma API')
} else if (Environment.isPenpot()) {
  console.log('Using Penpot API')
}
```

### UI Context (iframe)

```typescript
// Import for UI context (runs in iframe)
import { Environment } from 'kito/ui'

// Detect current design tool (async in UI context)
const tool = await Environment.getCurrent()
console.log(`Running in ${tool}`) // 'figma' or 'penpot'

// Check specific design tool
if (await Environment.isFigma()) {
  console.log('Using Figma UI')
} else if (await Environment.isPenpot()) {
  console.log('Using Penpot UI')
}
```

## API Reference

### Editor Context (`kito/editor`)

#### Environment

- `Environment.getCurrent()` - Get current design tool
- `Environment.getCurrentCommand()` - Get command that triggered plugin
- `Environment.getEnvironmentInfo()` - Get complete environment details
- `Environment.isFigma()` - Check if running in Figma
- `Environment.isPenpot()` - Check if running in Penpot
- `Environment.isFramer()` - Check if running in Framer

### UI Context (`kito/ui`)

#### Environment

- `Environment.getCurrent()` - Get current design tool (async)
- `Environment.getEnvironmentInfo()` - Get complete environment details (async)
- `Environment.isFigma()` - Check if running in Figma (async)
- `Environment.isPenpot()` - Check if running in Penpot (async)
- `Environment.isFramer()` - Check if running in Framer (async)

## Design Tool Support

| Tool | Editor Context | UI Context | Status |
|------|---------------|------------|--------|
| Figma | ✅ | ✅ | Stable |
| Penpot | ✅ | ✅ | Stable |
| Framer | 🚧 | 🚧 | Planned |

## TypeScript Support

kito is built with TypeScript and provides full type definitions:

```typescript
import type { DesignTool, EnvironmentInfo } from 'kito/editor'

const tool: DesignTool = Environment.getCurrent()
const info: EnvironmentInfo = Environment.getEnvironmentInfo()
```

## Build Configuration

The library uses standard package exports, so no special bundler configuration is needed:

### Webpack
```javascript
// No special configuration needed
module.exports = {
  resolve: {
    extensions: ['.js', '.json']
  }
}
```

### Vite
```javascript
// No special configuration needed
export default defineConfig({
  resolve: {
    extensions: ['.js', '.json']
  }
})
```

### Rollup
```javascript
import resolve from '@rollup/plugin-node-resolve'

export default {
  plugins: [
    resolve({
      exportConditions: ['import', 'module', 'default']
    })
  ]
}
```

## Development

### Prerequisites

- Bun 1.0+
- TypeScript 5.3+

### Setup

```bash
cd kito
bun install
```

### Build

```bash
bun run build
```

### Development Mode

```bash
bun run dev
```

### Testing

```bash
bun test
```

### Code Quality

```bash
# Run ESLint
bun run lint

# Fix auto-fixable issues
bun run lint:fix

# Run tests with coverage
bun run test:coverage

# Run tests in watch mode
bun run test:watch
```

## File structure

```
kito/
├── src/
│   ├── index.ts          # Main entry (throws error)
│   ├── editor.ts         # Editor context exports
│   ├── ui.ts            # UI context exports
│   ├── editor/          # Editor-specific modules
│   ├── ui/              # UI-specific modules
│   ├── nodes/           # Node mapping system
│   ├── shared/          # Shared utilities
│   └── types/           # TypeScript definitions
├── tests/
│   ├── editor/          # Editor context tests
│   ├── nodes/           # Node mapping tests
│   └── mocks/           # Mock implementations
├── dist/                # Built output
├── eslint.config.js     # ESLint configuration
└── tsconfig.json        # TypeScript configuration
```

## Context Separation

kito enforces explicit context separation to prevent common mistakes:

- **Editor Context**: Runs in plugin sandbox with `figma`/`penpot` globals
- **UI Context**: Runs in iframe with `window` object

This prevents:
- Trying to access `figma` API from UI code
- Trying to access `window` from Editor code
- Confusion about which context code is running in


## License

MIT License - see LICENSE file for details.

## Contributing

Contributions are welcome! Please see CONTRIBUTING.md for guidelines.

## Code Quality & Testing

### ESLint Configuration

kito uses a sophisticated ESLint setup with different rules for different contexts:

- **Source code (`src/`)**: Strict rules for production quality
- **Test files (`tests/`)**: Relaxed rules for easier test development
- **Mock files (`tests/mocks/`)**: Very relaxed rules for mock implementations

### Test Coverage

The project includes comprehensive tests for:
- Environment detection (Editor & UI contexts)
- Node mapping system (Figma & Penpot)
- Cross-platform compatibility
- Mock implementations

### Development Tools

- **Bun**: Fast test runner, package manager, and runtime
- **TypeScript**: Full type safety
- **ESLint**: Code quality enforcement
- **tsup**: Modern build system

## Roadmap

- [x] **Iteration 1**: Foundation & Environment Detection
- [x] **Iteration 1.5**: Node Mapping System & Testing Infrastructure
- [ ] **Iteration 2**: Basic Messaging
- [ ] **Iteration 3**: Actions & Lifecycle
- [ ] **Iteration 4**: Storage Operations
- [ ] **Iteration 5**: Canvas Operations
- [ ] **Iteration 6**: History Operations
- [ ] **Iteration 7**: OpenNode Mappers
- [ ] **Iteration 8**: Text Support
- [ ] **Iteration 9**: Hierarchy Operations
- [ ] **Iteration 10**: Comprehensive Testing
- [ ] **Iteration 11**: UI Component Migration
- [ ] **Iteration 12**: Cleanup & Documentation
