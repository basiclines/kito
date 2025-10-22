/**
 * Figma-specific node types and interfaces
 * Uses official Figma plugin types from @figma/plugin-typings
 * 
 * Note: Figma types are globally available when @figma/plugin-typings is installed
 */

// Type aliases for Figma's global types (for convenience and clarity)
export type FigmaSceneNode = SceneNode
export type FigmaBaseNode = BaseNode
export type FigmaFrameNode = FrameNode
export type FigmaTextNode = TextNode
export type FigmaRectangleNode = RectangleNode
export type FigmaEllipseNode = EllipseNode
export type FigmaLineNode = LineNode
export type FigmaVectorNode = VectorNode
export type FigmaInstanceNode = InstanceNode
export type FigmaComponentNode = ComponentNode
export type FigmaBooleanOperationNode = BooleanOperationNode
export type FigmaStarNode = StarNode
export type FigmaPolygonNode = PolygonNode
export type FigmaGroupNode = GroupNode
export type FigmaFontName = FontName

/**
 * Figma-specific node type mappings
 * These match Figma's actual node type strings
 */
export enum FigmaNodeType {
  FRAME = 'FRAME',
  GROUP = 'GROUP',
  RECTANGLE = 'RECTANGLE',
  TEXT = 'TEXT',
  ELLIPSE = 'ELLIPSE',
  LINE = 'LINE',
  VECTOR = 'VECTOR',
  INSTANCE = 'INSTANCE',
  COMPONENT = 'COMPONENT',
  BOOLEAN_OPERATION = 'BOOLEAN_OPERATION',
  STAR = 'STAR',
  POLYGON = 'POLYGON'
}

/**
 * Figma node properties that are commonly used
 * Uses official Figma types
 */
export interface FigmaNodeProperties {
  id: string
  name: string
  type: FigmaNodeType
  x: number
  y: number
  width: number
  height: number
  visible: boolean
  locked: boolean
  parent: FigmaSceneNode | null
  children?: FigmaSceneNode[]
}

/**
 * Figma-specific text properties
 * Uses official Figma FontName type
 */
export interface FigmaTextProperties {
  characters: string
  fontName: FigmaFontName
  fontSize: number
  textAlignHorizontal: 'LEFT' | 'CENTER' | 'RIGHT' | 'JUSTIFIED'
  textAlignVertical: 'TOP' | 'CENTER' | 'BOTTOM'
}

/**
 * Figma node creation options
 */
export interface FigmaCreateOptions {
  name?: string
  x?: number
  y?: number
  width?: number
  height?: number
}

/**
 * Type guard to check if a node is a text node
 */
export function isFigmaTextNode(node: FigmaSceneNode): node is FigmaTextNode {
  return node.type === 'TEXT'
}

/**
 * Type guard to check if a node is a frame node
 */
export function isFigmaFrameNode(node: FigmaSceneNode): node is FigmaFrameNode {
  return node.type === 'FRAME'
}

/**
 * Type guard to check if a node can have children
 */
export function canHaveChildren(node: FigmaSceneNode): node is FigmaFrameNode | FigmaComponentNode | FigmaInstanceNode | FigmaBooleanOperationNode {
  return ['FRAME', 'COMPONENT', 'INSTANCE', 'BOOLEAN_OPERATION'].includes(node.type)
}
