/**
 * Kito Nodes - Unified node abstraction for design tools
 * Exports all node-related types and utilities
 */

// Export Kito unified types (main API)
export {
  KitoNode,
  KitoNodeType,
  KitoCreateOptions,
  KitoCanvas,
  KitoNodeMapper
} from '@/src/nodes/KitoNodeTypes'

// Export mapper base classes and utilities
export {
  BaseKitoNodeMapper,
  createKitoNodeMapper,
  KitoNodeUtils
} from '@/src/nodes/KitoNodeMapper'

// Export specific mapper implementations
export { FigmaMapper } from '@/src/nodes/FigmaMapper'
export { PenpotMapper } from '@/src/nodes/PenpotMapper'

// Export platform-specific types (for advanced usage)
export {
  FigmaNodeType,
  FigmaNodeProperties,
  FigmaTextProperties,
  FigmaCreateOptions
} from '@/src/nodes/FigmaNodeTypes'

export {
  PenpotNodeType,
  PenpotNodeProperties,
  PenpotTextProperties,
  PenpotCreateOptions,
  PenpotBoardProperties
} from '@/src/nodes/PenpotNodeTypes'

// No backward compatibility needed - use KitoNode directly
