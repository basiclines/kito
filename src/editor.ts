/**
 * Kito Editor Context
 * 
 * This module provides the Editor context API for Kito.
 * Import this when your code runs in the plugin sandbox with figma/penpot globals.
 * 
 * @example
 * ```typescript
 * import { Environment } from 'kito/editor'
 * 
 * const tool = Environment.getCurrent()
 * console.log(`Running in ${tool}`)
 * ```
 */

// Export Environment module
export { Environment } from '@/editor/Environment'

// Re-export types for convenience
export type { DesignTool, EnvironmentInfo } from '@/types'
export type { KitoNode, KitoNodeType, KitoCreateOptions } from '@/nodes'
