## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-05-20 - Intl Formatter Hoisting
**Learning:** Reusing global hoisted `Intl` formatters (NumberFormat, DateTimeFormat) is significantly faster (~4-8x) than repeatedly calling `.toLocaleString()` or recreating formatters inside components. This reduces re-render latency and CPU usage in localized apps.
**Action:** Always hoist `Intl` formatters to the module level when the locale and options are static.
