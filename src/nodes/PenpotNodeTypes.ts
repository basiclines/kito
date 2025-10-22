/**
 * Penpot-specific node types and interfaces
 * Uses official Penpot plugin types from @penpot/plugin-types
 */

// Import Penpot's official types
import type {
  Shape,
  ShapeBase,
  Board,
  Group,
  Ellipse,
  Path,
  Image,
  Boolean as BooleanShape
} from '@penpot/plugin-types'

// Re-export Penpot's official types
export type {
  Shape,
  ShapeBase,
  Board,
  Group,
  Ellipse,
  Path,
  Image
} from '@penpot/plugin-types'

// Export Boolean with alias to avoid conflicts
export type { Boolean as BooleanShape } from '@penpot/plugin-types'

// Type aliases for Penpot's types (for convenience and clarity)
export type PenpotShape = Shape
export type PenpotShapeBase = ShapeBase
export type PenpotBoard = Board
export type PenpotGroup = Group
export type PenpotEllipse = Ellipse
export type PenpotPath = Path
export type PenpotImage = Image
export type PenpotBoolean = BooleanShape

/**
 * Penpot-specific node type mappings
 * These match Penpot's actual node type strings
 */
export enum PenpotNodeType {
  BOARD = 'board',
  GROUP = 'group',
  RECTANGLE = 'rect',
  TEXT = 'text',
  CIRCLE = 'circle',
  PATH = 'path',
  SVG = 'svg',
  IMAGE = 'image',
  BOOLEAN = 'bool'
}

/**
 * Penpot node properties that are commonly used
 * Uses official Penpot types
 */
export interface PenpotNodeProperties {
  id: string
  name: string
  type: PenpotNodeType
  x: number
  y: number
  width: number
  height: number
  visible: boolean
  blocked: boolean // Penpot uses 'blocked' instead of 'locked'
  parent: PenpotShape | null
  children?: PenpotShape[]
}

/**
 * Penpot-specific text properties
 * Uses official Penpot types
 */
export interface PenpotTextProperties {
  characters: string
  fontSize: number
  fontFamily: string
  textAlign: 'left' | 'center' | 'right' | 'justify'
  verticalAlign: 'top' | 'middle' | 'bottom'
}

/**
 * Penpot node creation options
 */
export interface PenpotCreateOptions {
  name?: string
  x?: number
  y?: number
  width?: number
  height?: number
}

/**
 * Penpot board (frame) specific properties
 * Uses official Penpot Board type
 */
export interface PenpotBoardProperties extends PenpotNodeProperties {
  background: string
  gridSize: number
  snapToGrid: boolean
}

/**
 * Type guard to check if a shape is a board
 */
export function isPenpotBoard(shape: PenpotShape): shape is PenpotBoard {
  return shape.type === 'board'
}

/**
 * Type guard to check if a shape is a group
 */
export function isPenpotGroup(shape: PenpotShape): shape is PenpotGroup {
  return shape.type === 'group'
}

/**
 * Type guard to check if a shape can have children
 */
export function canHaveChildren(shape: PenpotShape): shape is PenpotBoard | PenpotGroup {
  return ['board', 'group'].includes(shape.type)
}
