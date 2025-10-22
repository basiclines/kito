/**
 * Kito UI Context
 * 
 * This module provides the UI context API for Kito.
 * Import this when your code runs in the iframe with window object.
 * 
 * @example
 * ```typescript
 * import { Environment } from 'kito/ui'
 * 
 * const tool = await Environment.getCurrent()
 * console.log(`Running in ${tool}`)
 * ```
 */

// Export Environment module
export { Environment } from '@/ui/Environment'

// Re-export types for convenience
export type { DesignTool, EnvironmentInfo } from '@/types'
export type { KitoNode, KitoNodeType } from '@/nodes'
