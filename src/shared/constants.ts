/**
 * Design tool constants
 * Centralized constants for platform detection and configuration
 */

export const FIGMA = 'figma'
export const PENPOT = 'penpot'
export const FRAMER = 'framer'

// Design tool detection patterns
export const DESIGN_TOOLS = {
  FIGMA,
  PENPOT,
  FRAMER
} as const

// Global object names for detection
export const GLOBAL_OBJECTS = {
  FIGMA: 'figma',
  PENPOT: 'penpot',
  FRAMER: 'framer'
} as const

// Context types
export const CONTEXT_TYPES = {
  EDITOR: 'editor',
  UI: 'ui'
} as const
