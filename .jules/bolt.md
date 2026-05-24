## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-05-24 - Intl Formatter Hoisting
**Learning:** Using global `Intl` formatters is significantly faster (~5x - 8x) than native `toLocaleString` methods in this environment. Repeated instantiation of formatters during React render cycles can cause measurable latency, especially in lists.
**Action:** Always hoist `Intl` formatters for numbers and dates when they are used frequently in the UI.
