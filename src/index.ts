/**
 * Kito Library - Main Entry Point
 * 
 * This is the main entry point for the Kito library.
 * You must import from a specific context instead of this main module.
 * 
 * @throws {Error} Always throws an error with helpful import instructions
 */

// Throw helpful error if imported without /editor or /ui
throw new Error(
  'Kito must be imported with explicit context:\n' +
  '  Editor: import { Environment } from "kito/editor"\n' +
  '  UI: import { Environment } from "kito/ui"\n\n' +
  'The main "kito" import is not allowed to ensure clear context separation.'
)
