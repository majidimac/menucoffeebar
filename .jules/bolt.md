## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-03-09 - Intl Formatter Overhead
**Learning:** Instantiating `Intl.NumberFormat` or `Intl.DateTimeFormat` inside render loops or frequently called utility functions (like `toLocaleString`) is a significant performance bottleneck. These objects are expensive to create.
**Action:** Reuse global `Intl` formatter instances as module-level constants to eliminate instantiation overhead and improve rendering speed.
