## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Formatting Performance
**Learning:** `Intl.NumberFormat.format()` is significantly faster (~8.5x) than `Number.prototype.toLocaleString()`. Reusing a single `Intl` instance globally avoids the high cost of re-instantiating formatters within the render cycle.
**Action:** Hoist `Intl` formatter instances as global constants and reuse them across the application.
