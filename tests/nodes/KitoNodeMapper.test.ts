/**
 * Tests for KitoNodeMapper factory and base functionality
 */

import { describe, it, expect, beforeEach, afterEach } from 'bun:test'
import { createKitoNodeMapper } from '@/src/nodes/KitoNodeMapper'
import { setupFigmaMock, cleanupFigmaMock } from '@/tests/mocks/figma.mock'
import { setupPenpotMock, cleanupPenpotMock } from '@/tests/mocks/penpot.mock'

describe('KitoNodeMapper Factory', () => {
  beforeEach(() => {
    // Clean up any existing globals
    cleanupFigmaMock()
    cleanupPenpotMock()
  })

  afterEach(() => {
    // Clean up after each test
    cleanupFigmaMock()
    cleanupPenpotMock()
  })

  describe('createKitoNodeMapper()', () => {
    it('should create FigmaMapper for figma platform', () => {
      setupFigmaMock()
      
      const mapper = createKitoNodeMapper('figma')
      
      expect(mapper).toBeDefined()
      expect(mapper.constructor.name).toBe('FigmaMapper')
    })

    it('should create PenpotMapper for penpot platform', () => {
      setupPenpotMock()
      
      const mapper = createKitoNodeMapper('penpot')
      
      expect(mapper).toBeDefined()
      expect(mapper.constructor.name).toBe('PenpotMapper')
    })

    it('should throw error for unsupported framer platform', () => {
      expect(() => {
        createKitoNodeMapper('framer')
      }).toThrow('Framer support not yet implemented')
    })

    it('should throw error for unknown platform', () => {
      expect(() => {
        createKitoNodeMapper('unknown' as any)
      }).toThrow('Unsupported platform: unknown')
    })
  })

  describe('mapper interface compliance', () => {
    it('should implement required methods for FigmaMapper', () => {
      setupFigmaMock()
      const mapper = createKitoNodeMapper('figma')
      
      expect(typeof mapper.mapToKitoNode).toBe('function')
      expect(typeof mapper.mapFromKitoNode).toBe('function')
      expect(typeof mapper.getSelection).toBe('function')
      expect(typeof mapper.getCurrentPage).toBe('function')
      expect(typeof mapper.createNode).toBe('function')
    })

    it('should implement required methods for PenpotMapper', () => {
      setupPenpotMock()
      const mapper = createKitoNodeMapper('penpot')
      
      expect(typeof mapper.mapToKitoNode).toBe('function')
      expect(typeof mapper.mapFromKitoNode).toBe('function')
      expect(typeof mapper.getSelection).toBe('function')
      expect(typeof mapper.getCurrentPage).toBe('function')
      expect(typeof mapper.createNode).toBe('function')
    })
  })

  describe('mapper functionality', () => {
    it('should work with Figma environment', () => {
      setupFigmaMock()
      const mapper = createKitoNodeMapper('figma')
      
      const selection = mapper.getSelection()
      expect(Array.isArray(selection)).toBe(true)
      
      const page = mapper.getCurrentPage()
      expect(page).toBeDefined()
      expect(page._platform).toBe('figma')
    })

    it('should work with Penpot environment', () => {
      setupPenpotMock()
      const mapper = createKitoNodeMapper('penpot')
      
      const selection = mapper.getSelection()
      expect(Array.isArray(selection)).toBe(true)
      
      const page = mapper.getCurrentPage()
      expect(page).toBeDefined()
      expect(page._platform).toBe('penpot')
    })
  })
})
