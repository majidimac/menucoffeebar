## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-05-20 - Intl Formatter Reuse
**Learning:** Reusing `Intl` formatters (NumberFormat, DateTimeFormat) is significantly more efficient than calling `.toLocaleString()` repeatedly. In React render loops, this avoids thousands of redundant object allocations, improving frame rates during list updates. Benchmarking showed an ~8.5x performance gain compared to inline native methods.
**Action:** Always define `Intl` formatters as module-level constants when targeting a specific locale and reuse them via the `.format()` method.
