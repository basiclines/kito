/**
 * Test setup file
 * Configures global test environment
 */

// Set up test environment
process.env.NODE_ENV = 'test'

// Mock global objects that might be needed
globalThis.console = {
  ...console,
  // Suppress console output during tests unless explicitly needed
  log: () => {},
  warn: () => {},
  error: () => {}
}

// Add any global test utilities here
export {}
