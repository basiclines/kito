/**
 * Kito unified node types and interfaces
 * Contains the normalized types that work across all design tools
 */

import { DesignTool } from '@/src/types'

// Import platform-specific types for the unified interface
import type { FigmaSceneNode } from '@/src/nodes/FigmaNodeTypes'
import type { PenpotShape } from '@/src/nodes/PenpotNodeTypes'

/**
 * Unified node types (normalized across platforms)
 */
export enum KitoNodeType {
  FRAME = 'FRAME',
  GROUP = 'GROUP',
  RECTANGLE = 'RECTANGLE',
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  INSTANCE = 'INSTANCE',
  COMPONENT = 'COMPONENT',
  ELLIPSE = 'ELLIPSE',
  LINE = 'LINE',
  VECTOR = 'VECTOR'
}

/**
 * Unified Kito node interface
 * This is the normalized interface that developers will work with
 */
export interface KitoNode {
  _native: FigmaSceneNode | PenpotShape  // Native node reference (Figma/Penpot/Framer)
  _platform: DesignTool
  
  // Core properties (normalized across platforms)
  id: string
  name: string
  type: KitoNodeType
  x: number
  y: number
  width: number
  height: number
  visible: boolean
  locked: boolean
  
  // Hierarchy (normalized)
  readonly parent: KitoNode | null
  readonly children: KitoNode[]
  
  // Text properties (TEXT nodes only)
  readonly characters?: string
  
  // Mutation methods (platform-agnostic)
  setPosition(x: number, y: number): void
  setSize(width: number, height: number): void
  setName(name: string): void
  setCharacters(text: string): Promise<void>
  addChild(node: KitoNode): void
  removeChild(node: KitoNode): void
  clone(): KitoNode
  remove(): void
  getBounds(): { x: number; y: number; width: number; height: number }
  
  // Escape hatch - get native node if needed
  getNative(): FigmaSceneNode | PenpotShape
}

/**
 * Node creation options (unified)
 */
export interface KitoCreateOptions {
  name?: string
  x?: number
  y?: number
  width?: number
  height?: number
  visible?: boolean
  locked?: boolean
}

/**
 * Selection and canvas operations
 */
export interface KitoCanvas {
  getCurrentSelection(): KitoNode[]
  setSelection(nodes: KitoNode[]): void
  getCurrentPage(): KitoNode
  createFrame(options?: KitoCreateOptions): KitoNode
  createRectangle(options?: KitoCreateOptions): KitoNode
  createText(options?: KitoCreateOptions): KitoNode
  notify(message: string): void
}

/**
 * Node mapper interface
 */
export interface KitoNodeMapper {
  mapToKitoNode(platformNode: FigmaSceneNode | PenpotShape): KitoNode | null
  mapFromKitoNode(kitoNode: KitoNode): FigmaSceneNode | PenpotShape
  getSelection(): KitoNode[]
  getCurrentPage(): KitoNode
  createNode(type: KitoNodeType, options?: KitoCreateOptions): FigmaSceneNode | PenpotShape
}
