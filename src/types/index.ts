/**
 * Core types for Kito library
 * Provides type definitions for design tools and basic interfaces
 */

// Design tool type
export type DesignTool = 'figma' | 'penpot' | 'framer'

// Message types
export interface Message<T = any> {
  type: string
  payload?: T
}

export type MessageHandler<T = any> = (payload: T) => void

// Storage types
export interface StorageKeys {
  [key: string]: string
}

// Environment detection result
export interface EnvironmentInfo {
  tool: DesignTool
  command?: string | null
  isEditor: boolean
  isUI: boolean
}

// Re-export node types from nodes folder for convenience
export type { KitoNode, KitoNodeType } from '@/src/nodes'
