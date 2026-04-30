## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2025-05-15 - Intl Formatter Hoisting
**Learning:** Native `toLocaleString`, `toLocaleTimeString`, and `toLocaleDateString` methods are expensive because they instantiate a new `Intl` object on every call. In a React app with frequent re-renders and many localized strings (like prices and timestamps), this overhead accumulates significantly (~7x slower for numbers in this environment).
**Action:** Always hoist `Intl` formatters to the top level or a shared utility when using them for repetitive localized formatting.
