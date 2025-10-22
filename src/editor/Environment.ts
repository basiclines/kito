/**
 * Environment detection for Editor context
 * Detects design tool and provides context information
 */

import type { DesignTool, EnvironmentInfo } from '@/src/types'
import { DESIGN_TOOLS } from '@/src/shared/constants'

/**
 * Environment detection utility for Editor context
 * Runs in plugin sandbox with figma/penpot globals
 */
class EditorEnvironment {
  private _currentTool: DesignTool | null = null
  private _currentCommand: string | null = null

  /**
   * Reset cached values (for testing)
   * @internal
   */
  _reset(): void {
    this._currentTool = null
    this._currentCommand = null
  }

  /**
   * Get current design tool
   * @returns {DesignTool} The detected design tool
   */
  getCurrent(): DesignTool {
    if (this._currentTool) {
      return this._currentTool
    }

    // Check for Figma global
    if (typeof globalThis !== 'undefined' && 'figma' in globalThis) {
      this._currentTool = DESIGN_TOOLS.FIGMA
      return this._currentTool
    }

    // Check for Penpot global
    if (typeof globalThis !== 'undefined' && 'penpot' in globalThis) {
      this._currentTool = DESIGN_TOOLS.PENPOT
      return this._currentTool
    }

    // Check for Framer global (future support)
    if (typeof globalThis !== 'undefined' && 'framer' in globalThis) {
      this._currentTool = DESIGN_TOOLS.FRAMER
      return this._currentTool
    }

    throw new Error('No supported design tool detected. Expected figma, penpot, or framer global.')
  }

  /**
   * Get current command that triggered the plugin
   * @returns {string | null} The command name or null if not available
   */
  getCurrentCommand(): string | null {
    if (this._currentCommand) {
      return this._currentCommand
    }

    try {
      const tool = this.getCurrent()
      
      if (tool === DESIGN_TOOLS.FIGMA) {
        // Access figma.command if available
        const figma = globalThis as any
        if (figma.figma && typeof figma.figma.command === 'string') {
          this._currentCommand = figma.figma.command
          return this._currentCommand
        }
      }
      
      // Penpot and Framer don't have command context
      this._currentCommand = null
      return this._currentCommand
    } catch {
      // No design tool detected
      this._currentCommand = null
      return this._currentCommand
    }
  }

  /**
   * Get comprehensive environment information
   * @returns {EnvironmentInfo} Complete environment details
   */
  getEnvironmentInfo(): EnvironmentInfo {
    return {
      tool: this.getCurrent(),
      command: this.getCurrentCommand(),
      isEditor: true,
      isUI: false
    }
  }

  /**
   * Check if running in a specific design tool
   * @param {DesignTool} tool - Tool to check for
   * @returns {boolean} True if running in the specified tool
   */
  isDesignTool(tool: DesignTool): boolean {
    return this.getCurrent() === tool
  }

  /**
   * Check if running in Figma
   * @returns {boolean} True if running in Figma
   */
  isFigma(): boolean {
    return this.isDesignTool(DESIGN_TOOLS.FIGMA)
  }

  /**
   * Check if running in Penpot
   * @returns {boolean} True if running in Penpot
   */
  isPenpot(): boolean {
    return this.isDesignTool(DESIGN_TOOLS.PENPOT)
  }

  /**
   * Check if running in Framer
   * @returns {boolean} True if running in Framer
   */
  isFramer(): boolean {
    return this.isDesignTool(DESIGN_TOOLS.FRAMER)
  }
}

// Export singleton instance
export const Environment = new EditorEnvironment()
