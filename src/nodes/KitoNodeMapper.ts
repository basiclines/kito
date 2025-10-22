/**
 * Kito Node Mapper - Base class for platform-specific node mapping
 * Provides the foundation for mapping between platform nodes and Kito nodes
 */

import { KitoNode, KitoNodeType, KitoCreateOptions, KitoNodeMapper } from '@/src/nodes/KitoNodeTypes'
import { DesignTool } from '@/src/types'

// Import platform-specific types
import type { FigmaSceneNode } from '@/src/nodes/FigmaNodeTypes'
import type { PenpotShape } from '@/src/nodes/PenpotNodeTypes'

/**
 * Base mapper class that defines the contract for platform mappers
 */
export abstract class BaseKitoNodeMapper implements KitoNodeMapper {
  protected platform: DesignTool

  constructor(platform: DesignTool) {
    this.platform = platform
  }

  /**
   * Map platform node to Kito node
   * @param platformNode - Native platform node (FigmaSceneNode or PenpotShape)
   * @returns KitoNode or null if invalid
   */
  abstract mapToKitoNode(platformNode: FigmaSceneNode | PenpotShape): KitoNode | null

  /**
   * Extract native platform node from Kito node
   * @param kitoNode - Kito node wrapper
   * @returns Native platform node (FigmaSceneNode or PenpotShape)
   */
  mapFromKitoNode(kitoNode: KitoNode): FigmaSceneNode | PenpotShape {
    return kitoNode._native
  }

  /**
   * Get current selection as Kito nodes
   * @returns Array of selected Kito nodes
   */
  abstract getSelection(): KitoNode[]

  /**
   * Get current page as Kito node
   * @returns Current page as Kito node
   */
  abstract getCurrentPage(): KitoNode

  /**
   * Create a new platform node
   * @param type - Type of node to create
   * @param options - Node creation options
   * @returns Native platform node (FigmaSceneNode or PenpotShape)
   */
  abstract createNode(type: KitoNodeType, options?: KitoCreateOptions): FigmaSceneNode | PenpotShape

  /**
   * Map platform-specific node type to Kito node type
   * @param platformType - Platform-specific type
   * @returns Normalized Kito node type
   */
  protected abstract mapNodeType(platformType: string): KitoNodeType

  /**
   * Check if a node is of a specific type
   * @param node - Platform node to check
   * @param type - Type to check for
   * @returns True if node is of specified type
   */
  protected abstract isNodeType(node: FigmaSceneNode | PenpotShape, type: string): boolean

  /**
   * Get platform-specific global object (figma, penpot, etc.)
   * @returns Platform global object
   */
  protected abstract getPlatformGlobal(): any
}

/**
 * Factory function to create appropriate mapper based on platform
 * @param platform - Design tool platform
 * @returns Appropriate mapper instance
 */
export function createKitoNodeMapper(platform: DesignTool): KitoNodeMapper {
  switch (platform) {
    case 'figma':
      // Import FigmaMapper dynamically to avoid circular dependencies
      const { FigmaMapper } = require('./FigmaMapper')
      return new FigmaMapper()
    
    case 'penpot':
      // Import PenpotMapper dynamically to avoid circular dependencies
      const { PenpotMapper } = require('./PenpotMapper')
      return new PenpotMapper()
    
    case 'framer':
      throw new Error('Framer support not yet implemented. This will be added in future iterations.')
    
    default:
      throw new Error(`Unsupported platform: ${platform}`)
  }
}

/**
 * Utility functions for node mapping
 */
export class KitoNodeUtils {
  /**
   * Wrap multiple platform nodes into Kito nodes
   * @param mapper - Node mapper instance
   * @param platformNodes - Array of platform nodes
   * @returns Array of Kito nodes
   */
  static wrapMany(mapper: KitoNodeMapper, platformNodes: (FigmaSceneNode | PenpotShape)[]): KitoNode[] {
    return platformNodes
      .map(node => mapper.mapToKitoNode(node))
      .filter((node): node is KitoNode => node !== null)
  }

  /**
   * Unwrap multiple Kito nodes into platform nodes
   * @param mapper - Node mapper instance
   * @param kitoNodes - Array of Kito nodes
   * @returns Array of platform nodes
   */
  static unwrapMany(mapper: KitoNodeMapper, kitoNodes: KitoNode[]): (FigmaSceneNode | PenpotShape)[] {
    return kitoNodes.map(node => mapper.mapFromKitoNode(node))
  }

  /**
   * Wrap a single platform node into Kito node
   * @param mapper - Node mapper instance
   * @param platformNode - Platform node
   * @returns Kito node or null
   */
  static wrap(mapper: KitoNodeMapper, platformNode: FigmaSceneNode | PenpotShape): KitoNode | null {
    return mapper.mapToKitoNode(platformNode)
  }

  /**
   * Unwrap a single Kito node into platform node
   * @param mapper - Node mapper instance
   * @param kitoNode - Kito node
   * @returns Platform node
   */
  static unwrap(mapper: KitoNodeMapper, kitoNode: KitoNode): FigmaSceneNode | PenpotShape {
    return mapper.mapFromKitoNode(kitoNode)
  }
}
