/**
 * Mock Penpot objects for testing
 * Provides realistic mock implementations of Penpot's API
 */

export function createMockPenpotShape(overrides: Partial<any> = {}) {
  return {
    id: 'uuid-1',
    name: 'MockShape',
    type: 'board',
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    visible: true,
    blocked: false,
    parent: null,
    children: [],
    characters: '',
    remove: () => {},
    resize: (_w: number, _h: number) => {},
    clone: function() { return this },
    ...overrides
  }
}

export function createMockPenpotTextShape(overrides: Partial<any> = {}) {
  return createMockPenpotShape({
    type: 'text',
    characters: 'Hello World',
    ...overrides
  })
}

export function createMockPenpotBoard(overrides: Partial<any> = {}) {
  return createMockPenpotShape({
    type: 'board',
    children: [],
    ...overrides
  })
}

export function createMockPenpot() {
  const mockShapes = [
    createMockPenpotShape({ id: 'uuid-1', name: 'Board 1' }),
    createMockPenpotTextShape({ id: 'uuid-2', name: 'Text 1' })
  ]

  return {
    currentPage: {
      id: 'page-1',
      name: 'Page 1'
    },
    selection: mockShapes,
    localStorage: {
      getItem: (_key: string) => null,
      setItem: (_key: string, _value: string) => {}
    },
    ui: {
      sendMessage: (_msg: any) => {},
      onMessage: (_callback: any) => {},
      open: (_name: string, _url: string, _options: any) => {},
      resize: (_w: number, _h: number) => {}
    },
    createBoard: () => createMockPenpotBoard(),
    createRectangle: () => createMockPenpotShape({ type: 'rect' }),
    createText: (text: string) => createMockPenpotTextShape({ characters: text }),
    createEllipse: () => createMockPenpotShape({ type: 'circle' }),
    closePlugin: () => {},
    on: (_event: string, _callback: (...args: any[]) => void, _props?: any) => {}
  }
}

export function setupPenpotMock() {
  const mockPenpot = createMockPenpot()
  // @ts-expect-error - Mocking global penpot object for testing
  globalThis.penpot = mockPenpot
  return mockPenpot
}

export function cleanupPenpotMock() {
  // @ts-expect-error - Cleaning up global penpot object after testing
  delete globalThis.penpot
}
