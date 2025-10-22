/**
 * Penpot Node Mapper Implementation
 * Maps Penpot shapes to Kito nodes using official Penpot types
 */

import { BaseKitoNodeMapper } from '@/src/nodes/KitoNodeMapper'
import { KitoNode, KitoNodeType, KitoCreateOptions } from '@/src/nodes/KitoNodeTypes'
import type { PenpotShape } from '@/src/nodes/PenpotNodeTypes'

/**
 * Penpot-specific node mapper
 * Converts Penpot shapes to unified Kito nodes
 */
export class PenpotMapper extends BaseKitoNodeMapper {
  constructor() {
    super('penpot')
  }

  /**
   * Map Penpot shape to Kito node
   */
  mapToKitoNode(penpotShape: PenpotShape): KitoNode | null {
    if (!penpotShape) return null

    const mapper = this // Reference to the mapper instance

    return {
      _native: penpotShape,
      _platform: 'penpot',
      
      // Core properties (direct mapping from Penpot)
      id: penpotShape.id,
      name: penpotShape.name,
      type: this.mapNodeType(penpotShape.type),
      x: penpotShape.x,
      y: penpotShape.y,
      width: penpotShape.width,
      height: penpotShape.height,
      visible: penpotShape.visible,
      locked: penpotShape.blocked, // Penpot uses 'blocked' instead of 'locked'
      
      // Hierarchy (lazy mapping)
      get parent() {
        return penpotShape.parent ? mapper.mapToKitoNode(penpotShape.parent) : null
      },
      get children() {
        return 'children' in penpotShape 
          ? penpotShape.children?.map(child => mapper.mapToKitoNode(child)).filter((node): node is KitoNode => node !== null) || []
          : []
      },
      
      // Text properties (TEXT shapes only)
      get characters() {
        return penpotShape.type === 'text' ? (penpotShape as any).characters : undefined
      },
      
      // Mutation methods
      setPosition: (x: number, y: number) => {
        penpotShape.x = x
        penpotShape.y = y
      },
      
      setSize: (width: number, height: number) => {
        // Note: Penpot shapes have read-only width/height, so we use resize if available
        if ('resize' in penpotShape) {
          (penpotShape as any).resize(width, height)
        }
      },
      
      setName: (name: string) => {
        penpotShape.name = name
      },
      
      async setCharacters(text: string) {
        if (penpotShape.type === 'text') {
          // Penpot doesn't require font loading
          (penpotShape as any).characters = text
        }
      },
      
      addChild: (childNode: KitoNode) => {
        const nativeChild = this.mapFromKitoNode(childNode)
        if ('children' in penpotShape) {
          (penpotShape as any).children = [...(penpotShape as any).children, nativeChild]
        }
      },
      
      removeChild: (childNode: KitoNode) => {
        const nativeChild = this.mapFromKitoNode(childNode)
        // Penpot-specific removal logic
        if ('remove' in nativeChild) {
          (nativeChild as any).remove()
        }
      },
      
      clone: () => {
        const cloned = (penpotShape as any).clone()
        return this.mapToKitoNode(cloned)!
      },
      
      remove: () => {
        if ('remove' in penpotShape) {
          (penpotShape as any).remove()
        }
      },
      
      getBounds: () => ({
        x: penpotShape.x,
        y: penpotShape.y,
        width: penpotShape.width,
        height: penpotShape.height
      }),
      
      getNative: () => penpotShape
    }
  }

  /**
   * Map Penpot shape type to Kito node type
   */
  protected mapNodeType(penpotType: string): KitoNodeType {
    const typeMap: Record<string, KitoNodeType> = {
      'board': KitoNodeType.FRAME,    // Penpot calls frames "boards"
      'group': KitoNodeType.GROUP,
      'rect': KitoNodeType.RECTANGLE,
      'text': KitoNodeType.TEXT,
      'circle': KitoNodeType.ELLIPSE,
      'path': KitoNodeType.VECTOR,
      'image': KitoNodeType.IMAGE
    }
    return typeMap[penpotType] || KitoNodeType.RECTANGLE
  }

  /**
   * Check if a Penpot shape is of a specific type
   */
  protected isNodeType(shape: PenpotShape, type: string): boolean {
    return shape.type === type
  }

  /**
   * Get Penpot global object
   */
  protected getPlatformGlobal(): any {
    return penpot
  }

  /**
   * Get current selection as Kito nodes
   */
  getSelection(): KitoNode[] {
    const selection = penpot.selection
    return selection.map(shape => this.mapToKitoNode(shape)).filter(Boolean) as KitoNode[]
  }

  /**
   * Get current page as Kito node
   */
  getCurrentPage(): KitoNode {
    // Note: Page is not a Shape, so we'll create a wrapper
    const page = penpot.currentPage
    if (!page) {
      throw new Error('No current page available')
    }
    
    return {
      _native: page as any, // Type assertion for now
      _platform: 'penpot',
      id: page.id,
      name: page.name,
      type: KitoNodeType.FRAME, // Treat page as frame
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      visible: true,
      locked: false,
      get parent() { return null },
      get children() { return [] },
      get characters() { return undefined },
      setPosition: () => {},
      setSize: () => {},
      setName: () => {},
      setCharacters: async () => {},
      addChild: () => {},
      removeChild: () => {},
      clone: () => this.getCurrentPage(),
      remove: () => {},
      getBounds: () => ({ x: 0, y: 0, width: 0, height: 0 }),
      getNative: () => page as any
    }
  }

  /**
   * Create a new Penpot shape
   */
  createNode(type: KitoNodeType, options?: KitoCreateOptions): PenpotShape {
    let shape: PenpotShape

    switch (type) {
      case KitoNodeType.FRAME:
        shape = penpot.createBoard() // Penpot calls frames "boards"
        break
      case KitoNodeType.RECTANGLE:
        shape = penpot.createRectangle()
        break
      case KitoNodeType.TEXT:
        shape = penpot.createText('') || penpot.createRectangle() // Fallback if createText returns null
        break
      case KitoNodeType.ELLIPSE:
        shape = penpot.createEllipse()
        break
      default:
        shape = penpot.createRectangle()
    }

    // Apply options after creation
    if (options) {
      if (options.name) shape.name = options.name
      if (options.x !== undefined) shape.x = options.x
      if (options.y !== undefined) shape.y = options.y
      if (options.width !== undefined && options.height !== undefined) {
        // Set width and height properties
        const shapeWithSize = shape as any
        shapeWithSize.width = options.width
        shapeWithSize.height = options.height
      }
    }

    return shape
  }
}
