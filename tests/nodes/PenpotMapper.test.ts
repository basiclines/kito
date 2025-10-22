/**
 * Tests for Penpot Mapper
 */

import { describe, it, expect, beforeEach, afterEach } from 'bun:test'
import { PenpotMapper } from '@/src/nodes/PenpotMapper'
import { KitoNodeType } from '@/src/nodes/KitoNodeTypes'
import { setupPenpotMock, cleanupPenpotMock, createMockPenpotShape, createMockPenpotTextShape } from '@/tests/mocks/penpot.mock'

describe('PenpotMapper', () => {
  let mapper: PenpotMapper

  beforeEach(() => {
    setupPenpotMock()
    mapper = new PenpotMapper()
  })

  afterEach(() => {
    cleanupPenpotMock()
  })

  describe('mapToKitoNode()', () => {
    it('should map basic Penpot shape properties', () => {
      const penpotShape = createMockPenpotShape({
        id: 'uuid-1',
        name: 'Test Board',
        type: 'board',
        x: 100,
        y: 200,
        width: 300,
        height: 400
      })

      const kitoNode = mapper.mapToKitoNode(penpotShape)

      expect(kitoNode).not.toBeNull()
      expect(kitoNode!._native).toBe(penpotShape)
      expect(kitoNode!._platform).toBe('penpot')
      expect(kitoNode!.id).toBe('uuid-1')
      expect(kitoNode!.name).toBe('Test Board')
      expect(kitoNode!.type).toBe(KitoNodeType.FRAME) // board maps to FRAME
      expect(kitoNode!.x).toBe(100)
      expect(kitoNode!.y).toBe(200)
      expect(kitoNode!.width).toBe(300)
      expect(kitoNode!.height).toBe(400)
      expect(kitoNode!.visible).toBe(true)
      expect(kitoNode!.locked).toBe(false) // blocked maps to locked
    })

    it('should map text shape properties', () => {
      const penpotShape = createMockPenpotTextShape({
        id: 'uuid-2',
        name: 'Test Text',
        characters: 'Hello World'
      })

      const kitoNode = mapper.mapToKitoNode(penpotShape)

      expect(kitoNode).not.toBeNull()
      expect(kitoNode!.type).toBe(KitoNodeType.TEXT)
      expect(kitoNode!.characters).toBe('Hello World')
    })

    it('should map blocked to locked', () => {
      const penpotShape = createMockPenpotShape({
        blocked: true
      })

      const kitoNode = mapper.mapToKitoNode(penpotShape)

      expect(kitoNode!.locked).toBe(true)
    })

    it('should return null for null input', () => {
      const result = mapper.mapToKitoNode(null as any)
      expect(result).toBeNull()
    })

    it('should normalize shape types correctly', () => {
      const testCases = [
        { penpotType: 'board', expected: KitoNodeType.FRAME },
        { penpotType: 'group', expected: KitoNodeType.GROUP },
        { penpotType: 'rect', expected: KitoNodeType.RECTANGLE },
        { penpotType: 'text', expected: KitoNodeType.TEXT },
        { penpotType: 'circle', expected: KitoNodeType.ELLIPSE },
        { penpotType: 'path', expected: KitoNodeType.VECTOR },
        { penpotType: 'unknown', expected: KitoNodeType.RECTANGLE }
      ]

      testCases.forEach(({ penpotType, expected }) => {
        const penpotShape = createMockPenpotShape({ type: penpotType })
        const kitoNode = mapper.mapToKitoNode(penpotShape)
        expect(kitoNode!.type).toBe(expected)
      })
    })
  })

  describe('mapFromKitoNode()', () => {
    it('should extract native Penpot shape', () => {
      const penpotShape = createMockPenpotShape()
      const kitoNode = mapper.mapToKitoNode(penpotShape)!

      const extracted = mapper.mapFromKitoNode(kitoNode)
      expect(extracted).toBe(penpotShape)
    })
  })

  describe('getSelection()', () => {
    it('should return current selection as Kito nodes', () => {
      const selection = mapper.getSelection()
      
      expect(Array.isArray(selection)).toBe(true)
      expect(selection.length).toBe(2) // Based on mock setup
      expect(selection[0]._platform).toBe('penpot')
      expect(selection[1]._platform).toBe('penpot')
    })
  })

  describe('getCurrentPage()', () => {
    it('should return current page as Kito node', () => {
      const page = mapper.getCurrentPage()
      
      expect(page._platform).toBe('penpot')
      expect(page.type).toBe(KitoNodeType.FRAME)
      expect(page.name).toBe('Page 1')
    })
  })

  describe('createNode()', () => {
    it('should create board (frame) node', () => {
      const node = mapper.createNode(KitoNodeType.FRAME, { name: 'Test Board' })
      
      expect(node.type).toBe('board')
      expect(node.name).toBe('Test Board')
    })

    it('should create text node', () => {
      const node = mapper.createNode(KitoNodeType.TEXT, { name: 'Test Text' })
      
      expect(node.type).toBe('text')
      expect(node.name).toBe('Test Text')
    })

    it('should create rectangle node', () => {
      const node = mapper.createNode(KitoNodeType.RECTANGLE, { name: 'Test Rect' })
      
      expect(node.type).toBe('rect')
      expect(node.name).toBe('Test Rect')
    })

    it('should apply creation options', () => {
      const node = mapper.createNode(KitoNodeType.FRAME, {
        name: 'Custom Board',
        x: 50,
        y: 75,
        width: 200,
        height: 150
      })
      
      expect(node.name).toBe('Custom Board')
      expect(node.x).toBe(50)
      expect(node.y).toBe(75)
      expect(node.width).toBe(200)
      expect(node.height).toBe(150)
    })
  })

  describe('KitoNode mutation methods', () => {
    it('should set position', () => {
      const penpotShape = createMockPenpotShape()
      const kitoNode = mapper.mapToKitoNode(penpotShape)!

      kitoNode.setPosition(100, 200)
      
      expect(penpotShape.x).toBe(100)
      expect(penpotShape.y).toBe(200)
    })

    it('should set name', () => {
      const penpotShape = createMockPenpotShape()
      const kitoNode = mapper.mapToKitoNode(penpotShape)!

      kitoNode.setName('New Name')
      
      expect(penpotShape.name).toBe('New Name')
    })

    it('should set characters for text shapes', async () => {
      const penpotShape = createMockPenpotTextShape()
      const kitoNode = mapper.mapToKitoNode(penpotShape)!

      await kitoNode.setCharacters('New Text')
      
      expect(penpotShape.characters).toBe('New Text')
    })

    it('should get bounds', () => {
      const penpotShape = createMockPenpotShape({ x: 10, y: 20, width: 30, height: 40 })
      const kitoNode = mapper.mapToKitoNode(penpotShape)!

      const bounds = kitoNode.getBounds()
      
      expect(bounds).toEqual({
        x: 10,
        y: 20,
        width: 30,
        height: 40
      })
    })

    it('should get native shape', () => {
      const penpotShape = createMockPenpotShape()
      const kitoNode = mapper.mapToKitoNode(penpotShape)!

      const native = kitoNode.getNative()
      
      expect(native).toBe(penpotShape)
    })
  })
})
