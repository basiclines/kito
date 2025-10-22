/**
 * Tests for KitoNodeUtils
 */

import { describe, it, expect, beforeEach, afterEach } from 'bun:test'
import { KitoNodeUtils } from '@/src/nodes/KitoNodeMapper'
import { FigmaMapper } from '@/src/nodes/FigmaMapper'
import { PenpotMapper } from '@/src/nodes/PenpotMapper'
import { setupFigmaMock, cleanupFigmaMock, createMockFigmaNode } from '@/tests/mocks/figma.mock'
import { setupPenpotMock, cleanupPenpotMock, createMockPenpotShape } from '@/tests/mocks/penpot.mock'

describe('KitoNodeUtils', () => {
  let figmaMapper: FigmaMapper
  let penpotMapper: PenpotMapper

  beforeEach(() => {
    setupFigmaMock()
    setupPenpotMock()
    figmaMapper = new FigmaMapper()
    penpotMapper = new PenpotMapper()
  })

  afterEach(() => {
    cleanupFigmaMock()
    cleanupPenpotMock()
  })

  describe('wrap()', () => {
    it('should wrap a single Figma node', () => {
      const figmaNode = createMockFigmaNode({ id: '1:1', name: 'Test' })
      
      const kitoNode = KitoNodeUtils.wrap(figmaMapper, figmaNode)
      
      expect(kitoNode).not.toBeNull()
      expect(kitoNode!._native).toBe(figmaNode)
      expect(kitoNode!._platform).toBe('figma')
      expect(kitoNode!.name).toBe('Test')
    })

    it('should wrap a single Penpot shape', () => {
      const penpotShape = createMockPenpotShape({ id: 'uuid-1', name: 'Test' })
      
      const kitoNode = KitoNodeUtils.wrap(penpotMapper, penpotShape)
      
      expect(kitoNode).not.toBeNull()
      expect(kitoNode!._native).toBe(penpotShape)
      expect(kitoNode!._platform).toBe('penpot')
      expect(kitoNode!.name).toBe('Test')
    })

    it('should return null for null input', () => {
      const result = KitoNodeUtils.wrap(figmaMapper, null as any)
      expect(result).toBeNull()
    })
  })

  describe('unwrap()', () => {
    it('should unwrap a Kito node to Figma node', () => {
      const figmaNode = createMockFigmaNode({ id: '1:1' })
      const kitoNode = figmaMapper.mapToKitoNode(figmaNode)!
      
      const unwrapped = KitoNodeUtils.unwrap(figmaMapper, kitoNode)
      
      expect(unwrapped).toBe(figmaNode)
    })

    it('should unwrap a Kito node to Penpot shape', () => {
      const penpotShape = createMockPenpotShape({ id: 'uuid-1' })
      const kitoNode = penpotMapper.mapToKitoNode(penpotShape)!
      
      const unwrapped = KitoNodeUtils.unwrap(penpotMapper, kitoNode)
      
      expect(unwrapped).toBe(penpotShape)
    })
  })

  describe('wrapMany()', () => {
    it('should wrap multiple Figma nodes', () => {
      const figmaNodes = [
        createMockFigmaNode({ id: '1:1', name: 'Node 1' }),
        createMockFigmaNode({ id: '1:2', name: 'Node 2' })
      ]
      
      const kitoNodes = KitoNodeUtils.wrapMany(figmaMapper, figmaNodes)
      
      expect(kitoNodes).toHaveLength(2)
      expect(kitoNodes[0]._platform).toBe('figma')
      expect(kitoNodes[0].name).toBe('Node 1')
      expect(kitoNodes[1]._platform).toBe('figma')
      expect(kitoNodes[1].name).toBe('Node 2')
    })

    it('should wrap multiple Penpot shapes', () => {
      const penpotShapes = [
        createMockPenpotShape({ id: 'uuid-1', name: 'Shape 1' }),
        createMockPenpotShape({ id: 'uuid-2', name: 'Shape 2' })
      ]
      
      const kitoNodes = KitoNodeUtils.wrapMany(penpotMapper, penpotShapes)
      
      expect(kitoNodes).toHaveLength(2)
      expect(kitoNodes[0]._platform).toBe('penpot')
      expect(kitoNodes[0].name).toBe('Shape 1')
      expect(kitoNodes[1]._platform).toBe('penpot')
      expect(kitoNodes[1].name).toBe('Shape 2')
    })

    it('should filter out null results', () => {
      const figmaNodes = [
        createMockFigmaNode({ id: '1:1' }),
        null as any,
        createMockFigmaNode({ id: '1:2' })
      ]
      
      const kitoNodes = KitoNodeUtils.wrapMany(figmaMapper, figmaNodes)
      
      expect(kitoNodes).toHaveLength(2)
      expect(kitoNodes[0].id).toBe('1:1')
      expect(kitoNodes[1].id).toBe('1:2')
    })

    it('should handle empty array', () => {
      const kitoNodes = KitoNodeUtils.wrapMany(figmaMapper, [])
      
      expect(kitoNodes).toHaveLength(0)
    })
  })

  describe('unwrapMany()', () => {
    it('should unwrap multiple Kito nodes to Figma nodes', () => {
      const figmaNodes = [
        createMockFigmaNode({ id: '1:1' }),
        createMockFigmaNode({ id: '1:2' })
      ]
      const kitoNodes = figmaNodes.map(node => figmaMapper.mapToKitoNode(node)!)
      
      const unwrapped = KitoNodeUtils.unwrapMany(figmaMapper, kitoNodes)
      
      expect(unwrapped).toHaveLength(2)
      expect(unwrapped[0]).toBe(figmaNodes[0])
      expect(unwrapped[1]).toBe(figmaNodes[1])
    })

    it('should unwrap multiple Kito nodes to Penpot shapes', () => {
      const penpotShapes = [
        createMockPenpotShape({ id: 'uuid-1' }),
        createMockPenpotShape({ id: 'uuid-2' })
      ]
      const kitoNodes = penpotShapes.map(shape => penpotMapper.mapToKitoNode(shape)!)
      
      const unwrapped = KitoNodeUtils.unwrapMany(penpotMapper, kitoNodes)
      
      expect(unwrapped).toHaveLength(2)
      expect(unwrapped[0]).toBe(penpotShapes[0])
      expect(unwrapped[1]).toBe(penpotShapes[1])
    })

    it('should handle empty array', () => {
      const unwrapped = KitoNodeUtils.unwrapMany(figmaMapper, [])
      
      expect(unwrapped).toHaveLength(0)
    })
  })

  describe('cross-platform compatibility', () => {
    it('should maintain platform separation', () => {
      const figmaNode = createMockFigmaNode({ id: '1:1' })
      const penpotShape = createMockPenpotShape({ id: 'uuid-1' })
      
      const figmaKitoNode = KitoNodeUtils.wrap(figmaMapper, figmaNode)
      const penpotKitoNode = KitoNodeUtils.wrap(penpotMapper, penpotShape)
      
      expect(figmaKitoNode!._platform).toBe('figma')
      expect(penpotKitoNode!._platform).toBe('penpot')
      
      const unwrappedFigma = KitoNodeUtils.unwrap(figmaMapper, figmaKitoNode!)
      const unwrappedPenpot = KitoNodeUtils.unwrap(penpotMapper, penpotKitoNode!)
      
      expect(unwrappedFigma).toBe(figmaNode)
      expect(unwrappedPenpot).toBe(penpotShape)
    })
  })
})
