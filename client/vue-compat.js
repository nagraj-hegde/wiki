// Complete Vue 2/3 compatibility layer
// This module is aliased in webpack to intercept 'vue' imports
// It provides both Vue 2 and stub Vue 3 template helper functions

// Import Vue directly - the 'vue$' alias only matches exact 'vue' imports
// so this import from the node_modules path will work directly
import Vue from 'vue/dist/vue.esm.js'

// Core template rendering functions
const openBlock = () => {}
const closeBlock = () => {}
const createElementBlock = (type, props, children, patchFlag, dynamicProps) => null
const createBlock = (type, props, children, patchFlag, dynamicProps) => null
const createElementVNode = (type, props, children, patchFlag, dynamicProps) => null
const createVNode = (type, props, children, patchFlag, dynamicProps) => null
const createTextVNode = (text, flag) => null
const createCommentVNode = (text, asBlock) => null

// Fragment and scope management
const Fragment = Symbol('Fragment')
const _withScopeId = (id) => (fn) => fn
const _withCtx = (fn, ctx) => fn
const _pushScopeId = (id) => {}
const _popScopeId = () => {}

// Class and style normalization
const normalizeClass = (val) => {
  if (typeof val === 'string') return val
  if (Array.isArray(val)) return val.filter(Boolean).join(' ')
  if (typeof val === 'object') {
    return Object.keys(val).filter(key => val[key]).join(' ')
  }
  return ''
}
const normalizeStyle = (val) => {
  if (typeof val === 'string') return val
  if (Array.isArray(val)) return val.filter(Boolean).join('; ')
  if (typeof val === 'object') {
    return Object.keys(val).map(key => `${key}: ${val[key]}`).join('; ')
  }
  return ''
}
const normalizeProps = (props) => props

// Display and object manipulation
const toDisplayString = (val) => String(val ?? '')
const toHandlers = (obj) => obj
const mergeProps = (...objects) => Object.assign({}, ...objects)
const useCssModule = (name = '$style') => ({})

// Event and key modifiers
const withModifiers = (fn, modifiers) => fn
const withKeys = (fn, keys) => fn

// Hyperscript helper
const h = (tag, props, children) => ({ tag, props, children })

// Expose all functions to window for webpack
if (typeof window !== 'undefined') {
  window._openBlock = openBlock
  window._closeBlock = closeBlock
  window._createBlock = createBlock
  window._createElementBlock = createElementBlock
  window._createElementVNode = createElementVNode
  window._createVNode = createVNode
  window._createTextVNode = createTextVNode
  window._createCommentVNode = createCommentVNode
  window._Fragment = Fragment
  window._withScopeId = _withScopeId
  window._withCtx = _withCtx
  window._pushScopeId = _pushScopeId
  window._popScopeId = _popScopeId
  window._normalizeClass = normalizeClass
  window._normalizeStyle = normalizeStyle
  window._normalizeProps = normalizeProps
  window._toDisplayString = toDisplayString
  window._toHandlers = toHandlers
  window._mergeProps = mergeProps
  window._useCssModule = useCssModule
  window._withModifiers = withModifiers
  window._withKeys = withKeys
}

// Default export is Vue itself
export default Vue

// Named exports for all helper functions
export { 
  openBlock,
  closeBlock,
  createBlock,
  createElementBlock,
  createElementVNode,
  createVNode,
  createTextVNode,
  createCommentVNode,
  Fragment,
  _withScopeId,
  _withCtx,
  _pushScopeId,
  _popScopeId,
  normalizeClass,
  normalizeStyle,
  normalizeProps,
  toDisplayString,
  toHandlers,
  mergeProps,
  useCssModule,
  withModifiers,
  withKeys,
  h
}
