/**
 * Tests for Editor Environment detection
 */

import { describe, it, expect, beforeEach, afterEach } from 'bun:test'
import { Environment } from '@/src/editor/Environment'
import { setupFigmaMock, cleanupFigmaMock } from '@/tests/mocks/figma.mock'
import { setupPenpotMock, cleanupPenpotMock } from '@/tests/mocks/penpot.mock'

describe('Editor Environment', () => {
  beforeEach(() => {
    // Clean up any existing globals
    cleanupFigmaMock()
    cleanupPenpotMock()
    // Reset Environment cache
    Environment._reset()
  })

  afterEach(() => {
    // Clean up after each test
    cleanupFigmaMock()
    cleanupPenpotMock()
    // Reset Environment cache
    Environment._reset()
  })

  describe('getCurrent()', () => {
    it('should detect Figma environment', () => {
      setupFigmaMock()
      
      const tool = Environment.getCurrent()
      expect(tool).toBe('figma')
    })

    it('should detect Penpot environment', () => {
      // Ensure Figma is not available
      cleanupFigmaMock()
      setupPenpotMock()
      
      const tool = Environment.getCurrent()
      expect(tool).toBe('penpot')
    })

    it('should throw error when no design tool is detected', () => {
      // Ensure no design tools are available
      cleanupFigmaMock()
      cleanupPenpotMock()
      
      expect(() => {
        Environment.getCurrent()
      }).toThrow('No supported design tool detected')
    })

    it('should prefer Figma over Penpot when both are available', () => {
      setupFigmaMock()
      setupPenpotMock()
      
      const tool = Environment.getCurrent()
      expect(tool).toBe('figma')
    })
  })

  describe('getCurrentCommand()', () => {
    it('should return command in Figma environment', () => {
      const mockFigma = setupFigmaMock()
      mockFigma.command = 'test-command'
      
      const command = Environment.getCurrentCommand()
      expect(command).toBe('test-command')
    })

    it('should return null in Penpot environment', () => {
      // Ensure Figma is not available
      cleanupFigmaMock()
      setupPenpotMock()
      
      const command = Environment.getCurrentCommand()
      expect(command).toBeNull()
    })

    it('should return null when no command is available', () => {
      // Ensure Figma is not available
      cleanupFigmaMock()
      cleanupPenpotMock()
      
      const command = Environment.getCurrentCommand()
      expect(command).toBeNull()
    })
  })

  describe('getEnvironmentInfo()', () => {
    it('should return complete environment info for Figma', () => {
      const mockFigma = setupFigmaMock()
      mockFigma.command = 'test-command'
      
      const info = Environment.getEnvironmentInfo()
      
      expect(info).toEqual({
        tool: 'figma',
        command: 'test-command',
        isEditor: true,
        isUI: false
      })
    })

    it('should return complete environment info for Penpot', () => {
      // Ensure Figma is not available
      cleanupFigmaMock()
      setupPenpotMock()
      
      const info = Environment.getEnvironmentInfo()
      
      expect(info).toEqual({
        tool: 'penpot',
        command: null,
        isEditor: true,
        isUI: false
      })
    })
  })

  describe('platform detection methods', () => {
    it('should correctly identify Figma platform', () => {
      setupFigmaMock()
      
      expect(Environment.isFigma()).toBe(true)
      expect(Environment.isPenpot()).toBe(false)
      expect(Environment.isFramer()).toBe(false)
    })

    it('should correctly identify Penpot platform', () => {
      // Ensure Figma is not available
      cleanupFigmaMock()
      setupPenpotMock()
      
      expect(Environment.isFigma()).toBe(false)
      expect(Environment.isPenpot()).toBe(true)
      expect(Environment.isFramer()).toBe(false)
    })

    it('should correctly identify design tool', () => {
      setupFigmaMock()
      
      expect(Environment.isDesignTool('figma')).toBe(true)
      expect(Environment.isDesignTool('penpot')).toBe(false)
      expect(Environment.isDesignTool('framer')).toBe(false)
    })
  })
})
