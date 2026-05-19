## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-05-19 - Intl Formatter Hoisting
**Learning:** Reusing global `Intl` formatter instances is significantly faster (~6-8x) than repeated `toLocaleString` calls, especially inside list renders or high-frequency updates. This drastically reduces the overhead of locale data resolution and object instantiation during re-renders.
**Action:** Always hoist `Intl` formatters to the module scope for repeated localization tasks.
