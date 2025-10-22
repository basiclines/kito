/**
 * Mock Figma objects for testing
 * Provides realistic mock implementations of Figma's API
 */

export function createMockFigmaNode(overrides: Partial<any> = {}) {
  const node = {
    id: '1:1',
    name: 'MockNode',
    type: 'FRAME',
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    visible: true,
    locked: false,
    parent: null,
    children: [],
    characters: '',
    fontName: { family: 'Inter', style: 'Regular' },
    remove: () => {},
    resize: function(w: number, h: number) {
      this.width = w
      this.height = h
    },
    clone: function() { return this },
    appendChild: (_child: any) => {},
    ...overrides
  }
  return node
}

export function createMockFigmaTextNode(overrides: Partial<any> = {}) {
  return createMockFigmaNode({
    type: 'TEXT',
    characters: 'Hello World',
    fontName: { family: 'Inter', style: 'Regular' },
    ...overrides
  })
}

export function createMockFigmaFrameNode(overrides: Partial<any> = {}) {
  return createMockFigmaNode({
    type: 'FRAME',
    children: [],
    appendChild: (_child: any) => {},
    ...overrides
  })
}

export function createMockFigma() {
  const mockNodes = [
    createMockFigmaNode({ id: '1:1', name: 'Frame 1' }),
    createMockFigmaTextNode({ id: '1:2', name: 'Text 1' })
  ]

  return {
    currentPage: {
      id: 'page-1',
      name: 'Page 1',
      selection: mockNodes,
      children: mockNodes
    },
    clientStorage: {
      getAsync: async (_key: string) => null,
      setAsync: async (_key: string, _value: any) => {}
    },
    ui: {
      postMessage: (_msg: any) => {},
      onmessage: null,
      resize: (_w: number, _h: number) => {}
    },
    notify: (_text: string) => {},
    closePlugin: () => {},
    showUI: (_html: string, _options: any) => {},
    createFrame: () => createMockFigmaFrameNode(),
    createRectangle: () => createMockFigmaNode({ type: 'RECTANGLE' }),
    createText: () => createMockFigmaTextNode(),
    createEllipse: () => createMockFigmaNode({ type: 'ELLIPSE' }),
    loadFontAsync: async (_fontName: any) => {},
    command: 'test-command',
    mixed: Symbol('mixed')
  }
}

export function setupFigmaMock() {
  const mockFigma = createMockFigma()
  // @ts-expect-error - Mocking global figma object for testing
  globalThis.figma = mockFigma
  return mockFigma
}

export function cleanupFigmaMock() {
  // @ts-expect-error - Cleaning up global figma object after testing
  delete globalThis.figma
}
