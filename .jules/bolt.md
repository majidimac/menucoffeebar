## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Intl Formatter Hoisting Performance
**Learning:** Using native `toLocaleString` methods inside render loops is significantly slower (~1.4x to 5x) than reusing hoisted global `Intl` formatters because it avoids the overhead of repeated formatter instantiation.
**Action:** Always hoist `Intl` formatters to the top level or memoize them when localized rendering is frequent.
