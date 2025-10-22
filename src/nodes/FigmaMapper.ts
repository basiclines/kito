/**
 * Figma Node Mapper Implementation
 * Maps Figma nodes to Kito nodes using official Figma types
 */

import { BaseKitoNodeMapper } from '@/src/nodes/KitoNodeMapper'
import { KitoNode, KitoNodeType, KitoCreateOptions } from '@/src/nodes/KitoNodeTypes'
import { isFigmaTextNode } from '@/src/nodes/FigmaNodeTypes'
import type { FigmaSceneNode } from '@/src/nodes/FigmaNodeTypes'

/**
 * Figma-specific node mapper
 * Converts Figma nodes to unified Kito nodes
 */
export class FigmaMapper extends BaseKitoNodeMapper {
  constructor() {
    super('figma')
  }

  /**
   * Map Figma node to Kito node
   */
  mapToKitoNode(figmaNode: FigmaSceneNode): KitoNode | null {
    if (!figmaNode) return null

    const mapper = this // Reference to the mapper instance

    return {
      _native: figmaNode,
      _platform: 'figma',
      
      // Core properties (direct mapping from Figma)
      id: figmaNode.id,
      name: figmaNode.name,
      type: this.mapNodeType(figmaNode.type),
      x: 'x' in figmaNode ? figmaNode.x : 0,
      y: 'y' in figmaNode ? figmaNode.y : 0,
      width: 'width' in figmaNode ? figmaNode.width : 0,
      height: 'height' in figmaNode ? figmaNode.height : 0,
      visible: figmaNode.visible,
      locked: figmaNode.locked,
      
      // Hierarchy (lazy mapping)
      get parent() {
        return figmaNode.parent && 'id' in figmaNode.parent ? mapper.mapToKitoNode(figmaNode.parent as FigmaSceneNode) : null
      },
      get children() {
        return 'children' in figmaNode 
          ? figmaNode.children?.map(child => mapper.mapToKitoNode(child as FigmaSceneNode)).filter((node): node is KitoNode => node !== null) || []
          : []
      },
      
      // Text properties (TEXT nodes only)
      get characters() {
        return isFigmaTextNode(figmaNode) ? figmaNode.characters : undefined
      },
      
      // Mutation methods
      setPosition: (x: number, y: number) => {
        if ('x' in figmaNode) figmaNode.x = x
        if ('y' in figmaNode) figmaNode.y = y
      },
      
      setSize: (width: number, height: number) => {
        if ('resize' in figmaNode) {
          figmaNode.resize(width, height)
        }
      },
      
      setName: (name: string) => {
        figmaNode.name = name
      },
      
      async setCharacters(text: string) {
        if (isFigmaTextNode(figmaNode)) {
          // Load font before setting text (Figma requirement)
          if (figmaNode.fontName !== figma.mixed) {
            await figma.loadFontAsync(figmaNode.fontName)
          }
          figmaNode.characters = text
        }
      },
      
      addChild: (childNode: KitoNode) => {
        const nativeChild = this.mapFromKitoNode(childNode) as FigmaSceneNode
        if ('appendChild' in figmaNode) {
          figmaNode.appendChild(nativeChild)
        }
      },
      
      removeChild: (childNode: KitoNode) => {
        const nativeChild = this.mapFromKitoNode(childNode) as FigmaSceneNode
        nativeChild.remove()
      },
      
      clone: () => {
        const cloned = figmaNode.clone()
        return this.mapToKitoNode(cloned)!
      },
      
      remove: () => {
        figmaNode.remove()
      },
      
      getBounds: () => ({
        x: 'x' in figmaNode ? figmaNode.x : 0,
        y: 'y' in figmaNode ? figmaNode.y : 0,
        width: 'width' in figmaNode ? figmaNode.width : 0,
        height: 'height' in figmaNode ? figmaNode.height : 0
      }),
      
      getNative: () => figmaNode
    }
  }

  /**
   * Map Figma node type to Kito node type
   */
  protected mapNodeType(figmaType: string): KitoNodeType {
    const typeMap: Record<string, KitoNodeType> = {
      'FRAME': KitoNodeType.FRAME,
      'GROUP': KitoNodeType.GROUP,
      'RECTANGLE': KitoNodeType.RECTANGLE,
      'TEXT': KitoNodeType.TEXT,
      'ELLIPSE': KitoNodeType.ELLIPSE,
      'LINE': KitoNodeType.LINE,
      'VECTOR': KitoNodeType.VECTOR,
      'INSTANCE': KitoNodeType.INSTANCE,
      'COMPONENT': KitoNodeType.COMPONENT
    }
    return typeMap[figmaType] || KitoNodeType.RECTANGLE
  }

  /**
   * Check if a Figma node is of a specific type
   */
  protected isNodeType(node: FigmaSceneNode, type: string): boolean {
    return node.type === type
  }

  /**
   * Get Figma global object
   */
  protected getPlatformGlobal(): any {
    return figma
  }

  /**
   * Get current selection as Kito nodes
   */
  getSelection(): KitoNode[] {
    const selection = figma.currentPage.selection
    return selection.map(node => this.mapToKitoNode(node)).filter(Boolean) as KitoNode[]
  }

  /**
   * Get current page as Kito node
   */
  getCurrentPage(): KitoNode {
    // Note: PageNode is not a SceneNode, so we'll create a wrapper
    const page = figma.currentPage
    return {
      _native: page as any, // Type assertion for now
      _platform: 'figma',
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
   * Create a new Figma node
   */
  createNode(type: KitoNodeType, options?: KitoCreateOptions): FigmaSceneNode {
    let node: FigmaSceneNode

    switch (type) {
      case KitoNodeType.FRAME:
        node = figma.createFrame()
        break
      case KitoNodeType.RECTANGLE:
        node = figma.createRectangle()
        break
      case KitoNodeType.TEXT:
        node = figma.createText()
        break
      case KitoNodeType.ELLIPSE:
        node = figma.createEllipse()
        break
      default:
        node = figma.createRectangle()
    }

    // Apply options after creation
    if (options) {
      if (options.name) node.name = options.name
      if (options.x !== undefined && 'x' in node) node.x = options.x
      if (options.y !== undefined && 'y' in node) node.y = options.y
      if (options.width !== undefined && options.height !== undefined && 'resize' in node) {
        node.resize(options.width, options.height)
      }
    }

    return node
  }
}
