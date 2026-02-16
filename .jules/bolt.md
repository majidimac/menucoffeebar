## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - RTL Alignment and Performance Patterns
**Learning:** In RTL (fa-IR), justify-start aligns to the right. Use border-l for right-side sidebars to separate from content. Reusing Intl formatters and hoisting components significantly improves performance in monolithic components.
**Action:** Apply RTL-aware alignment (justify-start for right) and always hoist/memoize presentational components.
