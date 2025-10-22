/**
 * Environment detection for UI context
 * Detects design tool from parent window messages
 */

import type { DesignTool, EnvironmentInfo } from '@/src/types'
import { DESIGN_TOOLS } from '@/src/shared/constants'

/**
 * Environment detection utility for UI context
 * Runs in iframe with window object
 */
class UIEnvironment {
  private _currentTool: DesignTool | null = null
  private _detectionPromise: Promise<DesignTool> | null = null

  /**
   * Get current design tool
   * @returns {Promise<DesignTool>} Promise that resolves to the detected design tool
   */
  async getCurrent(): Promise<DesignTool> {
    if (this._currentTool) {
      return this._currentTool
    }

    if (this._detectionPromise) {
      return this._detectionPromise
    }

    this._detectionPromise = this.detectDesignTool()
    this._currentTool = await this._detectionPromise
    return this._currentTool
  }

  /**
   * Detect design tool from parent window context
   * @private
   * @returns {Promise<DesignTool>} Promise that resolves to detected tool
   */
  private async detectDesignTool(): Promise<DesignTool> {
    return new Promise((resolve, reject) => {
      // Check if we can detect from parent window
      if (typeof window !== 'undefined' && window.parent) {
        // Try to detect from parent window properties
        try {
          // Check for Figma-specific properties
          if (window.parent !== window && 'figma' in window.parent) {
            resolve(DESIGN_TOOLS.FIGMA)
            return
          }

          // Check for Penpot-specific properties
          if (window.parent !== window && 'penpot' in window.parent) {
            resolve(DESIGN_TOOLS.PENPOT)
            return
          }

          // Check for Framer-specific properties
          if (window.parent !== window && 'framer' in window.parent) {
            resolve(DESIGN_TOOLS.FRAMER)
            return
          }
        } catch (error) {
          // Cross-origin restrictions might prevent access
          console.warn('[UIEnvironment] Cannot access parent window properties:', error)
        }
      }

      // Fallback: try to detect from URL or other indicators
      if (typeof window !== 'undefined' && window.location) {
        const url = window.location.href.toLowerCase()
        
        if (url.includes('figma.com') || url.includes('figma')) {
          resolve(DESIGN_TOOLS.FIGMA)
          return
        }
        
        if (url.includes('penpot.app') || url.includes('penpot')) {
          resolve(DESIGN_TOOLS.PENPOT)
          return
        }
        
        if (url.includes('framer.com') || url.includes('framer')) {
          resolve(DESIGN_TOOLS.FRAMER)
          return
        }
      }

      // Last resort: wait for a message from the editor
      const timeout = setTimeout(() => {
        reject(new Error('Could not detect design tool from UI context. Make sure the editor is sending environment information.'))
      }, 5000)

      const messageHandler = (event: MessageEvent) => {
        if (event.data && event.data.type === 'environment-info') {
          clearTimeout(timeout)
          window.removeEventListener('message', messageHandler)
          
          const tool = event.data.tool
          if (Object.values(DESIGN_TOOLS).includes(tool)) {
            resolve(tool as DesignTool)
          } else {
            reject(new Error(`Unknown design tool: ${tool}`))
          }
        }
      }

      window.addEventListener('message', messageHandler)
    })
  }

  /**
   * Get comprehensive environment information
   * @returns {Promise<EnvironmentInfo>} Promise that resolves to complete environment details
   */
  async getEnvironmentInfo(): Promise<EnvironmentInfo> {
    const tool = await this.getCurrent()
    
    return {
      tool,
      command: null, // UI context doesn't have access to command
      isEditor: false,
      isUI: true
    }
  }

  /**
   * Check if running in a specific design tool
   * @param {DesignTool} tool - Tool to check for
   * @returns {Promise<boolean>} Promise that resolves to true if running in the specified tool
   */
  async isDesignTool(tool: DesignTool): Promise<boolean> {
    const currentTool = await this.getCurrent()
    return currentTool === tool
  }

  /**
   * Check if running in Figma
   * @returns {Promise<boolean>} Promise that resolves to true if running in Figma
   */
  async isFigma(): Promise<boolean> {
    return this.isDesignTool(DESIGN_TOOLS.FIGMA)
  }

  /**
   * Check if running in Penpot
   * @returns {Promise<boolean>} Promise that resolves to true if running in Penpot
   */
  async isPenpot(): Promise<boolean> {
    return this.isDesignTool(DESIGN_TOOLS.PENPOT)
  }

  /**
   * Check if running in Framer
   * @returns {Promise<boolean>} Promise that resolves to true if running in Framer
   */
  async isFramer(): Promise<boolean> {
    return this.isDesignTool(DESIGN_TOOLS.FRAMER)
  }
}

// Export singleton instance
export const Environment = new UIEnvironment()
