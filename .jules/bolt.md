## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - Intl Formatter Hoisting
**Learning:** Intl.NumberFormat and Intl.DateTimeFormat are expensive to instantiate. Calling .toLocaleString() repeatedly in a render loop causes a significant performance bottleneck due to frequent internal object creation.
**Action:** Hoist Intl formatters to module scope for reuse. In this environment, reuse provided a ~7.3x speedup compared to repeated instantiation.
