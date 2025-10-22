/**
 * Tests for Figma Mapper
 */

import { describe, it, expect, beforeEach, afterEach } from 'bun:test'
import { FigmaMapper } from '@/src/nodes/FigmaMapper'
import { KitoNodeType } from '@/src/nodes/KitoNodeTypes'
import { setupFigmaMock, cleanupFigmaMock, createMockFigmaNode, createMockFigmaTextNode } from '@/tests/mocks/figma.mock'

describe('FigmaMapper', () => {
  let mapper: FigmaMapper

  beforeEach(() => {
    setupFigmaMock()
    mapper = new FigmaMapper()
  })

  afterEach(() => {
    cleanupFigmaMock()
  })

  describe('mapToKitoNode()', () => {
    it('should map basic Figma node properties', () => {
      const figmaNode = createMockFigmaNode({
        id: '1:1',
        name: 'Test Frame',
        type: 'FRAME',
        x: 100,
        y: 200,
        width: 300,
        height: 400
      })

      const kitoNode = mapper.mapToKitoNode(figmaNode)

      expect(kitoNode).not.toBeNull()
      expect(kitoNode!._native).toBe(figmaNode)
      expect(kitoNode!._platform).toBe('figma')
      expect(kitoNode!.id).toBe('1:1')
      expect(kitoNode!.name).toBe('Test Frame')
      expect(kitoNode!.type).toBe(KitoNodeType.FRAME)
      expect(kitoNode!.x).toBe(100)
      expect(kitoNode!.y).toBe(200)
      expect(kitoNode!.width).toBe(300)
      expect(kitoNode!.height).toBe(400)
      expect(kitoNode!.visible).toBe(true)
      expect(kitoNode!.locked).toBe(false)
    })

    it('should map text node properties', () => {
      const figmaNode = createMockFigmaTextNode({
        id: '1:2',
        name: 'Test Text',
        characters: 'Hello World'
      })

      const kitoNode = mapper.mapToKitoNode(figmaNode)

      expect(kitoNode).not.toBeNull()
      expect(kitoNode!.type).toBe(KitoNodeType.TEXT)
      expect(kitoNode!.characters).toBe('Hello World')
    })

    it('should return null for null input', () => {
      const result = mapper.mapToKitoNode(null as any)
      expect(result).toBeNull()
    })

    it('should normalize node types correctly', () => {
      const testCases = [
        { figmaType: 'FRAME', expected: KitoNodeType.FRAME },
        { figmaType: 'GROUP', expected: KitoNodeType.GROUP },
        { figmaType: 'RECTANGLE', expected: KitoNodeType.RECTANGLE },
        { figmaType: 'TEXT', expected: KitoNodeType.TEXT },
        { figmaType: 'ELLIPSE', expected: KitoNodeType.ELLIPSE },
        { figmaType: 'UNKNOWN', expected: KitoNodeType.RECTANGLE }
      ]

      testCases.forEach(({ figmaType, expected }) => {
        const figmaNode = createMockFigmaNode({ type: figmaType })
        const kitoNode = mapper.mapToKitoNode(figmaNode)
        expect(kitoNode!.type).toBe(expected)
      })
    })
  })

  describe('mapFromKitoNode()', () => {
    it('should extract native Figma node', () => {
      const figmaNode = createMockFigmaNode()
      const kitoNode = mapper.mapToKitoNode(figmaNode)!

      const extracted = mapper.mapFromKitoNode(kitoNode)
      expect(extracted).toBe(figmaNode)
    })
  })

  describe('getSelection()', () => {
    it('should return current selection as Kito nodes', () => {
      const selection = mapper.getSelection()
      
      expect(Array.isArray(selection)).toBe(true)
      expect(selection.length).toBe(2) // Based on mock setup
      expect(selection[0]._platform).toBe('figma')
      expect(selection[1]._platform).toBe('figma')
    })
  })

  describe('getCurrentPage()', () => {
    it('should return current page as Kito node', () => {
      const page = mapper.getCurrentPage()
      
      expect(page._platform).toBe('figma')
      expect(page.type).toBe(KitoNodeType.FRAME)
      expect(page.name).toBe('Page 1')
    })
  })

  describe('createNode()', () => {
    it('should create frame node', () => {
      const node = mapper.createNode(KitoNodeType.FRAME, { name: 'Test Frame' })
      
      expect(node.type).toBe('FRAME')
      expect(node.name).toBe('Test Frame')
    })

    it('should create text node', () => {
      const node = mapper.createNode(KitoNodeType.TEXT, { name: 'Test Text' })
      
      expect(node.type).toBe('TEXT')
      expect(node.name).toBe('Test Text')
    })

    it('should create rectangle node', () => {
      const node = mapper.createNode(KitoNodeType.RECTANGLE, { name: 'Test Rect' })
      
      expect(node.type).toBe('RECTANGLE')
      expect(node.name).toBe('Test Rect')
    })

    it('should apply creation options', () => {
      const node = mapper.createNode(KitoNodeType.FRAME, {
        name: 'Custom Frame',
        x: 50,
        y: 75,
        width: 200,
        height: 150
      })
      
      expect(node.name).toBe('Custom Frame')
      expect(node.x).toBe(50)
      expect(node.y).toBe(75)
      expect(node.width).toBe(200)
      expect(node.height).toBe(150)
    })
  })

  describe('KitoNode mutation methods', () => {
    it('should set position', () => {
      const figmaNode = createMockFigmaNode()
      const kitoNode = mapper.mapToKitoNode(figmaNode)!

      kitoNode.setPosition(100, 200)
      
      expect(figmaNode.x).toBe(100)
      expect(figmaNode.y).toBe(200)
    })

    it('should set name', () => {
      const figmaNode = createMockFigmaNode()
      const kitoNode = mapper.mapToKitoNode(figmaNode)!

      kitoNode.setName('New Name')
      
      expect(figmaNode.name).toBe('New Name')
    })

    it('should set characters for text nodes', async () => {
      const figmaNode = createMockFigmaTextNode()
      const kitoNode = mapper.mapToKitoNode(figmaNode)!

      await kitoNode.setCharacters('New Text')
      
      expect(figmaNode.characters).toBe('New Text')
    })

    it('should get bounds', () => {
      const figmaNode = createMockFigmaNode({ x: 10, y: 20, width: 30, height: 40 })
      const kitoNode = mapper.mapToKitoNode(figmaNode)!

      const bounds = kitoNode.getBounds()
      
      expect(bounds).toEqual({
        x: 10,
        y: 20,
        width: 30,
        height: 40
      })
    })

    it('should get native node', () => {
      const figmaNode = createMockFigmaNode()
      const kitoNode = mapper.mapToKitoNode(figmaNode)!

      const native = kitoNode.getNative()
      
      expect(native).toBe(figmaNode)
    })
  })
})
