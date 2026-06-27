## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-06-27 - Intl Formatter Hoisting
**Learning:** Repeatedly creating Intl.NumberFormat and Intl.DateTimeFormat objects (including via .toLocaleString) inside render loops or frequently called utility functions is a significant performance bottleneck. Hoisting these to module scope provides a ~7x speedup in formatting operations.
**Action:** Always hoist Intl formatters to the global scope when the locale and options are static.
