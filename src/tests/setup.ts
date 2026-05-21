import { JSDOM } from 'jsdom'

const setupDom = () => {
  if (typeof document !== 'undefined') {
    return
  }

  const dom = new JSDOM('<!doctype html><html><body></body></html>', {
    url: 'http://localhost'
  })
  const testWindow = dom.window

  Object.defineProperty(globalThis, 'window', {
    value: testWindow,
    writable: true
  })
  Object.defineProperty(globalThis, 'document', {
    value: testWindow.document,
    writable: true
  })
  Object.defineProperty(globalThis, 'navigator', {
    value: testWindow.navigator,
    writable: true
  })
  Object.defineProperty(globalThis, 'HTMLElement', {
    value: testWindow.HTMLElement,
    writable: true
  })
  Object.defineProperty(globalThis, 'SVGElement', {
    value: testWindow.SVGElement,
    writable: true
  })
}

setupDom()
