// Vue 3 compatibility shim for Vue 2
// Provides stub implementations of Vue 3 helper functions
// These are required because vue-loader may generate Vue 3 style templates

import Vue from 'vue'

// Core template functions
const openBlock = () => {}
const closeBlock = () => {}
const createElementBlock = (type, props, children, patchFlag, dynamicProps) => {
  return null
}
const createBlock = (type, props, children, patchFlag, dynamicProps) => {
  return null
}
const createElementVNode = (type, props, children, patchFlag, dynamicProps) => {
  return null
}
const createVNode = (type, props, children, patchFlag, dynamicProps) => {
  return null
}
const createTextVNode = (text, flag) => null
const createCommentVNode = (text, asBlock) => null

// Fragment and scope helpers
const Fragment = Symbol('Fragment')
const _withScopeId = (id) => (fn) => fn
const _withCtx = (fn, ctx) => fn
const _pushScopeId = (id) => {}
const _popScopeId = () => {}

// Normalization functions
const normalizeClass = (val) => {
  if (typeof val === 'string') return val
  if (Array.isArray(val)) return val.filter(Boolean).join(' ')
  if (typeof val === 'object') {
    return Object.keys(val)
      .filter(key => val[key])
      .join(' ')
  }
  return ''
}
const normalizeStyle = (val) => {
  if (typeof val === 'string') return val
  if (Array.isArray(val)) return val.filter(Boolean).join('; ')
  if (typeof val === 'object') {
    return Object.keys(val)
      .map(key => `${key}: ${val[key]}`)
      .join('; ')
  }
  return ''
}
const normalizeProps = (props) => props

// Display and misc functions
const toDisplayString = (val) => String(val ?? '')
const toHandlers = (obj) => obj
const mergeProps = (...objs) => Object.assign({}, ...objs)
const useCssModule = (name = '$style') => ({})

// Guard components
const withModifiers = (fn, modifiers) => fn
const withKeys = (fn, keys) => fn

// Attach to global scope so webpack compiled code and ProvidePlugin can find them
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

export {
  openBlock,
  closeBlock,
  createElementBlock,
  createBlock,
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
  withKeys
}
